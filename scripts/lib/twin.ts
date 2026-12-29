import { execFile } from 'node:child_process';
import { cpSync, globSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { promisify } from 'node:util';
import type { Browser, BrowserContext, Page } from 'playwright';
import { serve } from './serve.ts';
import { root } from './site.ts';

/*
 * Kurulan paket, depodaki kaynakla aynı ekranı mı çiziyor?
 * Paketlenirken stil küçülür, sınıf ve değişken adları markanın adını alır. Tek ad atlanırsa kuralı hata vermeden düşer. Storybook kaynağı gösterdiği için bunu görmez.
 * Aynı sayfa iki kez derlenir, bir kez kurulan paketle, bir kez kaynakla. Her öğenin hesaplanan stili tek tek karşılaştırılır.
 */

const exec = promisify(execFile);

/** Kurulan projedeki sayfayı kaynağa bağlayıp derler. `neutral`: markanın adından depodaki ada. */
export async function buildFromSource(project: string, page: string, brand: string, neutral: (text: string) => string, out: string) {
  const cache = join(root, 'apps/docs/.cache');
  mkdirSync(cache, { recursive: true });
  const dir = mkdtempSync(join(cache, 'ikiz-'));
  try {
    cpSync(join(project, 'src'), join(dir, 'src'), { recursive: true });
    for (const file of globSync('src/**/*.{ts,tsx}', { cwd: dir })) writeFileSync(join(dir, file), neutral(readFileSync(join(dir, file), 'utf8')));
    cpSync(join(project, page), join(dir, page));
    const choose = relative(dir, join(root, 'packages/brand/build/choose.ts'));
    writeFileSync(join(dir, 'vite.config.mjs'), `import dsTokens from '@ds/tokens/postcss';
import react from '@vitejs/plugin-react';
import { brandAliases, brandPlugin } from '${choose}';

export default {
  plugins: [brandPlugin('${brand}'), react()],
  resolve: { alias: brandAliases('${brand}') },
  css: { postcss: { plugins: [dsTokens()] } },
  build: { outDir: '${out}', emptyOutDir: true, rollupOptions: { input: '${page}' } },
};
`);
    await exec('npx', ['vite', 'build', '--configLoader', 'native', '--logLevel', 'warn'], { cwd: dir, maxBuffer: 1 << 28 });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** Sayfadaki her öğenin (ve `::before`, `::after` parçasının) hesaplanan stili, tek sayıya indirilmiş. `detail` verilirse o öğenin bütün değerleri. */
function readStyles({ prefix, detail }: { prefix: string; detail?: number }) {
  // Adlar iki derlemede bilerek farklıdır. Değişkenin kendisi sayılmaz, onu kullanan özellik sayılır.
  const skipped = (name: string) => name.startsWith('--') || name === 'animation-name' || name === 'container-name';
  const parts = [...document.querySelectorAll('body *:not(script, style)')].flatMap((element) =>
    [undefined, '::before', '::after'].flatMap((pseudo) => {
      const style = getComputedStyle(element, pseudo);
      return pseudo && ['none', 'normal'].includes(style.content) ? [] : [{ element, pseudo, style }];
    }),
  );
  const valueOf = (style: CSSStyleDeclaration, name: string) => style.getPropertyValue(name).replaceAll(/url\([^)]*\)/g, 'url()');
  const nameOf = ({ element, pseudo }: (typeof parts)[number]) => {
    const example = element.closest('[data-example]')?.getAttribute('data-example') ?? 'katman';
    const classes = (element.getAttribute('class') ?? '').split(/\s+/).filter(Boolean).map((name) => (name.startsWith(`${prefix}-`) ? name.slice(prefix.length + 1) : name));
    return `${example} ${element.tagName.toLowerCase()}${classes.map((name) => `.${name}`).join('')}${pseudo ?? ''}`;
  };
  if (detail !== undefined) {
    const { style } = parts[detail]!;
    return { names: [], sums: [], values: Object.fromEntries([...style].filter((name) => !skipped(name)).map((name) => [name, valueOf(style, name)])) };
  }
  const sums = parts.map(({ style }) => {
    let sum = 0;
    for (const name of style) {
      if (skipped(name)) continue;
      const text = `${name}:${valueOf(style, name)}`;
      for (let at = 0; at < text.length; at++) sum = (Math.imul(sum, 31) + text.charCodeAt(at)) | 0;
    }
    return sum;
  });
  return { names: parts.map(nameOf), sums, values: {} as Record<string, string> };
}

/** Süren hareket bitirilir, sonsuz dönen durdurulur: iki sayfa aynı anda okunmaz. */
const settle = () => {
  for (const motion of document.getAnimations()) {
    try {
      motion.finish();
    } catch {
      motion.cancel();
    }
  }
};

interface Side {
  page: Page;
  prefix: string;
}

async function differences(where: string, source: Side, installed: Side): Promise<string[]> {
  const both = [source, installed];
  for (const { page } of both) await page.evaluate(settle);
  const [a, b] = await Promise.all(both.map(({ page, prefix }) => page.evaluate(readStyles, { prefix })));
  const lost = a!.names.findIndex((name, index) => name !== b!.names[index]);
  if (lost >= 0 || a!.names.length !== b!.names.length) return [`${where}: öğeler farklı: kaynakta ${a!.names[lost]}, pakette ${b!.names[lost]}`];
  const found: string[] = [];
  for (const [index, name] of a!.names.entries()) {
    if (a!.sums[index] === b!.sums[index]) continue;
    const [mine, theirs] = await Promise.all(both.map(({ page, prefix }) => page.evaluate(readStyles, { prefix, detail: index })));
    const changed = Object.keys(mine!.values).filter((key) => mine!.values[key] !== theirs!.values[key]);
    found.push(`${where}: ${name}: ${changed.slice(0, 4).map((key) => `${key} kaynakta ${mine!.values[key]}, pakette ${theirs!.values[key]}`).join('; ')}${changed.length > 4 ? ` ve ${changed.length - 4} değer daha` : ''}`);
    if (found.length === 12) break;
  }
  return found;
}

/** Klavyeyle gezilen her öğenin odak halkası. */
const readFocus = () =>
  [...document.querySelectorAll<HTMLElement>('body *')].flatMap((element) => {
    if (element.tabIndex < 0) return [];
    element.focus({ preventScroll: true });
    if (document.activeElement !== element) return [];
    const { outlineStyle, outlineWidth, outlineColor, outlineOffset, boxShadow } = getComputedStyle(element);
    return [[outlineStyle, outlineWidth, outlineColor, outlineOffset, boxShadow].join(' ')];
  });

/** Basılabilen ilk butonu işaretler: açık, görünen, üstü örtülmemiş. */
const markButton = () => {
  const button = [...document.querySelectorAll<HTMLElement>('[data-example] button:not(:disabled, [aria-disabled="true"])')].find((each) => {
    each.scrollIntoView({ block: 'center' });
    const { x, y, width, height } = each.getBoundingClientRect();
    return width > 8 && each.contains(document.elementFromPoint(x + width / 2, y + height / 2));
  });
  button?.setAttribute('data-ikiz', '');
  return Boolean(button);
};

/** Çizimler ve karakter ekrana gelince iner, bazı örnekler dört saniye yükleniyormuş gibi durur. Sayfa baştan sona gezilir, öğe sayısı bir süre değişmeyince bitmiş sayılır. */
async function finished(page: Page) {
  await page.evaluate(async () => {
    for (let top = 0; top < document.documentElement.scrollHeight; top += innerHeight / 2) {
      scrollTo(0, top);
      await new Promise((done) => setTimeout(done, 30));
    }
    scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle');
  await page.waitForFunction(() => performance.now() > 6000);
  let count = -1;
  for (let calm = 0; calm < 3; ) {
    const now = await page.locator('body *').count();
    calm = now === count ? calm + 1 : 0;
    count = now;
    await page.waitForTimeout(300);
  }
}

/** Aynı anı ve aynı karıştırma sırasını görsünler. */
const steady = () => {
  let seed = 7;
  Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
};

const views = [
  { width: 390, height: 844, theme: 'light' },
  { width: 820, height: 1180, theme: 'dark' },
  { width: 1280, height: 900, theme: 'light' },
] as const;

/** Derlenmiş iki klasördeki aynı sayfayı karşılaştırır, farkları döner. Sayfa `?theme=dark` ve `?only=Dialog` anlar. */
export async function compare(browser: Browser, page: string, source: string, installed: string, prefix: string) {
  const sites = await Promise.all([serve(source), serve(installed)]);
  const found: string[] = [];
  const total = { parts: 0, stops: 0, pressed: 0, opened: 0 };
  const view = async ({ width, height }: { width: number; height: number }) => {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
    await context.addInitScript(steady);
    await context.clock.setFixedTime(new Date('2026-12-28T10:00:00'));
    // Örneklerdeki dış adresler aranmaz: sonuç ağa bağlı kalmasın.
    await context.route((address) => address.hostname !== '127.0.0.1', (route) => route.abort());
    return context;
  };
  /** Aynı adres iki derlemede de açılır: önce kaynak, sonra paket. */
  const open = async (context: BrowserContext, query: string): Promise<[Side, Side]> => {
    const sides = await Promise.all(
      sites.map(async ({ url }, index) => {
        const tab = await context.newPage();
        await tab.goto(`${url}/${page}?${query}`);
        await tab.locator('html[data-ready]').waitFor({ timeout: 20_000 });
        await tab.evaluate(() => document.fonts.ready);
        return { page: tab, prefix: index === 0 ? 'ds' : prefix };
      }),
    );
    return [sides[0]!, sides[1]!];
  };
  try {
    let names: string[] = [];
    for (const { theme, ...size } of views) {
      const where = `${size.width} px, ${theme === 'light' ? 'açık' : 'koyu'}`;
      const context = await view(size);
      const sides = await open(context, `theme=${theme}`);
      await Promise.all(sides.map((side) => finished(side.page)));
      found.push(...(await differences(where, ...sides)));
      total.parts += await sides[0].page.locator('body *').count();
      names = await sides[0].page.evaluate(() => [...document.querySelectorAll<HTMLElement>('[data-example]')].filter((section) => section.querySelector('button:not(:disabled)')).map((section) => section.dataset.example!));
      // Tuşla gelen odak halkasını gösterir, fareyle gelen göstermez.
      const [mine, theirs] = await Promise.all(sides.map(async (side) => (await side.page.keyboard.press('Tab'), side.page.evaluate(readFocus))));
      const other = mine!.findIndex((ring, index) => ring !== theirs![index]);
      if (other >= 0 || mine!.length !== theirs!.length) found.push(`${where}: ${other + 1}. durakta odak halkası kaynakta ${mine![other]}, pakette ${theirs![other]}`);
      total.stops += mine!.length;
      await context.close();
    }
    // Örneğin ilk butonuna basılır: açılan pencere, liste ve ipucu da karşılaştırılır. Örneklerin kendi süreleri var, fark çıkarsa hepsi dolunca bir daha bakılır.
    // Damganın mürekkebi parmağın kâğıtta kaldığı süredir ve iki basış aynı süre sürmez: ikinci bakışta parmak, mürekkep dolana kadar kalır.
    const context = await view(views[0]);
    const press = async (name: string) => {
      for (const wait of [500, 5000]) {
        const sides = await open(context, `only=${name}`);
        const [pressable] = await Promise.all(sides.map((side) => side.page.evaluate(markButton)));
        if (pressable) await Promise.all(sides.map((side) => side.page.locator('[data-ikiz]').click({ timeout: 10_000, delay: wait < 5000 ? 0 : 1500 })));
        await Promise.all(sides.map((side) => side.page.waitForTimeout(wait)));
        const changed = await differences(`${name} butonuna basınca`, ...sides);
        const layers = await sides[0].page.locator('body > :not(section, script, style) *').count();
        await Promise.all(sides.map((side) => side.page.close()));
        if (changed.length && wait < 5000) continue;
        found.push(...changed);
        if (pressable) total.pressed++;
        if (layers) total.opened++;
        return;
      }
    };
    const queue = [...names];
    const lane = async () => {
      for (let name = queue.shift(); name; name = queue.shift()) {
        await press(name).catch((error: unknown) => found.push(`${name} açılamadı: ${error instanceof Error ? error.message.split('\n')[0] : String(error)}`));
      }
    };
    await Promise.all([lane(), lane(), lane(), lane()]);
    await context.close();
    return { found, ...total };
  } finally {
    for (const site of sites) site.close();
  }
}
