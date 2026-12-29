// Uçtan uca kabul denemesi: `docs/kabul-listesi.md` içindeki isteklerden ölçülebilenler, derlenmiş sitede bir kullanıcı gibi denenir.
//   node scripts/acceptance.ts --base http://…      yalnızca bazıları: --only boylar,ekranlar     bunların dışındakiler: --haric ekranlar      --json rapor.json
//   geliştirme sunucularında: --base http://127.0.0.1:6006 --native-base http://127.0.0.1:6007 --only ekranlar --yalniz soru
//   --only renk --yalniz Badge,Chip      renk ve sayfa denemeleri yalnızca bu bileşenlerde; --only ekranlar --yalniz soru  yalnızca bu akış
//
// Öbür denetimlerden farkı: tek tek parçalara değil, sistemin verdiği söze bakar. Aynı boydaki kontroller gerçekten eşit mi,
// tek bir ham renk her çıktıyı değiştiriyor mu, renk görmeyen biri durumları ayırıyor mu, ekranlar baştan sona oynanıyor mu?
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import type { BrowserContext, Locator, Page } from 'playwright';
import { PNG } from 'pngjs';
import { Graph } from '../apps/docs/src/doc/graph.ts';
import { readLinks } from '../apps/docs/src/doc/links.ts';
import { ways } from '../apps/docs/src/doc/screen-ways.ts';
import { EmblemIcon } from '../packages/icons/generated/icons/Emblem.js';
import { platformCode } from '../packages/mcp-server/src/platform-code.ts';
import { readApi } from './lib/api.ts';
import { components, kebab } from './lib/components.ts';
import { launch, patientFetch } from './lib/live-site.ts';
import { meanings } from './lib/meanings.ts';
import { showStory } from './lib/story.ts';
import { serve } from './lib/serve.ts';
import { brandIds, defaultBrand } from '../packages/brand/build/read.ts';
import { emblemShape } from '../packages/brand/src/index.ts';
import { momentNames, type MomentName } from '../packages/brand/src/names.ts';
import { branded, root } from './lib/site.ts';


const { values } = parseArgs({ options: { base: { type: 'string' }, 'native-base': { type: 'string' }, only: { type: 'string' }, haric: { type: 'string' }, yalniz: { type: 'string' }, json: { type: 'string' }, jobs: { type: 'string', default: '4' } } });
if (!values.base) throw new Error('Derlenmiş sitenin adresi gerekli: --base http://127.0.0.1:…');
const { base } = values;
const browser = await launch(base);

type Platform = 'storybook' | 'native';
interface Outcome { summary: string; problems: string[] }
const names: Record<Platform, string> = { storybook: 'web', native: 'native' };
/** Derlenmiş sitede iki önizleme aynı adresin altındadır. `--native-base` verilirse iki geliştirme sunucusudur. */
const at = (platform: Platform) => (values['native-base'] ? (platform === 'native' ? values['native-base'] : base) : `${base}/${platform}`);
const story = (platform: Platform, id: string, globals = '', args = '') => `${at(platform)}/iframe.html?id=${id}&viewMode=story${globals && `&globals=${globals}`}${args && `&args=${args}`}`;

/** İşleri aynı anda birkaç sekmede yapar. */
async function each<T>(items: T[], work: (item: T, page: Page) => Promise<void>, options: Parameters<typeof browser.newContext>[0] = {}, before?: (context: BrowserContext) => Promise<unknown>) {
  const queue = [...items];
  await Promise.all(Array.from({ length: Math.min(Number(values.jobs), queue.length) }, async () => {
    const context = await browser.newContext({ viewport: { width: 700, height: 900 }, ...options });
    await before?.(context);
    const page = await context.newPage();
    for (let item = queue.shift(); item !== undefined; item = queue.shift()) await work(item, page);
    await context.close();
  }));
}
/** Derlenmiş Storybook'taki hikâyeler. */
const listed = async (platform: Platform) => Object.values(((await (await patientFetch(`${base}/${platform}/index.json`)).json()) as { entries: Record<string, { id: string; type: string }> }).entries).filter(({ type }) => type === 'story').map(({ id }) => id);
/** Bileşenin en sade hikâyesi. Adı her bileşende `default` değildir. */
const plainest = (stories: string[], id: string) => ['default', 'primary'].map((end) => `${id}--${end}`).find((name) => stories.includes(name)) ?? stories.find((name) => name.startsWith(`${id}--`))!;
async function open(page: Page, url: string) {
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 30_000 });
  await page.evaluate(() => document.fonts.ready);
}

const heights = { xs: 32, sm: 40, md: 48, lg: 56, xl: 64 } as const;
/** Aynı boydaki bütün kontroller, iki platformda, piksel piksel aynı yüksekliktedir. */
async function sizes(): Promise<Outcome> {
  const problems: string[] = [];
  let measured = 0;
  const controls = ['Button', 'IconButton', 'TextField', 'PasswordField', 'SearchField', 'NumberInput', 'Select', 'Combobox', 'DatePicker', 'TimePicker', 'SegmentedControl'];
  const jobs = controls.flatMap((name) => {
    const { sizes: own } = components.find((component) => component.name === name)!;
    return (['storybook', 'native'] as const).flatMap((platform) => own.map((size) => ({ name, platform, size: size as keyof typeof heights })));
  });
  const stories = { storybook: await listed('storybook'), native: await listed('native') };
  await each(jobs, async ({ name, platform, size }, page) => {
    await open(page, story(platform, plainest(stories[platform], kebab(name)), 'audience:adult', `size:${size}`));
    await page.waitForTimeout(120);
    const found = await page.evaluate((wanted) => {
      const frame = document.querySelector('#storybook-root')!;
      const start = frame.querySelector('input:not([type=radio]), [role=combobox], [role=radio], input[type=radio], button, [role=button]')!;
      const all: number[] = [];
      for (let el: Element | null = start; el && el !== frame; el = el.parentElement) all.push(Math.round(el.getBoundingClientRect().height * 100) / 100);
      return { hit: all.includes(wanted), all };
    }, heights[size]);
    measured++;
    if (!found.hit) problems.push(`${name} ${names[platform]} ${size}: ${heights[size]} px olmalı, ölçülen ${found.all.join(', ')}`);
  });
  return { summary: `${controls.length} kontrol, iki platform, ${measured} ölçüm: aynı boy aynı yükseklikte (32, 40, 48, 56, 64 px)`, problems };
}

/** Storybook'u değişen markayla gerçekten derler. Yalnızca Button hikâyeleri alınır, gerisi yayındaki ayarın aynısıdır. */
function buildStorybook(copy: string, env: Record<string, string>) {
  const folder = join(copy, '.storybook');
  mkdirSync(folder);
  writeFileSync(join(folder, 'preview.ts'), "export { default } from '../../../apps/docs/.storybook/preview.tsx';\n");
  writeFileSync(join(folder, 'main.ts'), "import base from '../../../apps/docs/.storybook/main.ts';\n\nexport default { ...base, stories: ['../../../apps/docs/src/components/Button/Button.stories.tsx'] };\n");
  execFileSync('pnpm', ['exec', 'storybook', 'build', '-c', folder, '-o', join(copy, 'site'), '--quiet'], { cwd: join(root, 'apps/docs'), stdio: 'pipe', env: { ...process.env, ...env, STORYBOOK_DISABLE_TELEMETRY: '1' }, maxBuffer: 1 << 28 });
}
const buttonColor = async (storybook: string) => {
  const page = await browser.newPage();
  await open(page, `${storybook}/iframe.html?id=button--primary&viewMode=story`);
  const color = await page.locator('.ds-button').first().evaluate((el) => getComputedStyle(el).backgroundColor);
  await page.close();
  return color;
};
const rgb = (hex: string) => `rgb(${[1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16)).join(', ')})`;
/** Tek bir ham renk değişince web, React Native ve Figma çıktısı birlikte değişir; derlenen Storybook'ta Button yeni renkle boyanır. Marka rengi ise sessizce değişmez. */
async function token(): Promise<Outcome> {
  const problems: string[] = [];
  // Yeni kopyalanan depoda bu klasör yoktur.
  mkdirSync(join(root, '.gorsel'), { recursive: true });
  const copy = mkdtempSync(join(root, '.gorsel/token-'));
  const next = '#7f4dd6';
  // Marka klasörü depo dışında da durabilir: kopyada `brands.json` olmadığı için çıktı kopyanın içine yazılır.
  const env = { DS_BRANDS: join(copy, 'brands'), BRAND: defaultBrand };
  const own = join(env.DS_BRANDS, defaultBrand);
  const run = (...args: string[]) => execFileSync('node', args, { cwd: root, stdio: 'pipe', env: { ...process.env, ...env } }).toString();
  try {
    cpSync(join(root, 'brands', defaultBrand), own, { recursive: true, filter: (file) => !/\/(?:tools|node_modules)(?:\/|$)/.test(file.slice(root.length)) });
    run('packages/brand/build/color.ts', defaultBrand, `brand.500=${next}`);
    let guarded = false;
    try {
      run('packages/brand/build/cli.ts', defaultBrand);
    } catch (error) {
      guarded = /8350da/i.test(String((error as { stderr: Buffer }).stderr));
    }
    if (!guarded) problems.push('Marka rengi değişti ve derleme durmadı');
    // Marka kendi değerini değiştirirse: onun yayımladığı dosya ve ham renk birlikte yenilenir.
    const published = join(own, 'tokens/source.json');
    writeFileSync(published, readFileSync(published, 'utf8').replaceAll(/#8350da/gi, next));
    run('packages/brand/build/cli.ts', defaultBrand);
    const [was, now] = [join(root, 'packages/tokens/dist'), join(own, 'dist/tokens')];
    const outputs = ['tokens.css', 'native.js', 'index.js', 'figma.json', 'meta.json'];
    const count = (folder: string, file: string, color: string) => readFileSync(join(folder, file), 'utf8').toLowerCase().split(color).length - 1;
    const before = outputs.map((file) => count(was, file, '#8350da'));
    for (const [i, file] of outputs.entries()) {
      if (before[i] === 0) continue;
      if (count(now, file, '#8350da') > 0) problems.push(`${file} içinde eski renk kaldı`);
      if (count(now, file, next) < before[i]!) problems.push(`${file} yeni rengi ${count(now, file, next)} yerde taşıyor, ${before[i]} yerde olmalı`);
    }
    const old = await buttonColor(`${base}/storybook`);
    if (old !== rgb('#8350da')) problems.push(`Yayındaki Storybook'ta Button ${old}, ${rgb('#8350da')} olmalı`);
    buildStorybook(copy, env);
    const served = await serve(join(copy, 'site'));
    const painted = await buttonColor(served.url).finally(served.close);
    if (painted !== rgb(next)) problems.push(`Yeni tokenlarla derlenen Storybook'ta Button ${painted}, ${rgb(next)} olmalı`);
    return { summary: `Ham mor tek komutla değişti; ${outputs.filter((_, i) => before[i]).join(', ')} çıktılarında eski renk kalmadı, yeniden derlenen Storybook'ta Button ${old} yerine ${painted} oldu. Marka dosyası değişmeden derleme durdu`, problems };
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
}

/** Görme benzetimleri, Machado 2009 tam şiddette. Storybook'un süzgecindeki tabloyla aynı (`apps/docs/src/doc/vision.tsx`). */
const sights: Record<string, number[]> = {
  'gri ton': [0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722],
  protanopi: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  döteranopi: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  tritanopi: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
};
interface Shot { width: number; height: number; data: Uint8Array }
/** Görüntülerin birbirinden ayrıldığı dikdörtgen. Ölçüm yalnızca burada yapılır: ekranın kalanı zaten aynıdır. */
function changed(shots: Shot[]): { left: number; top: number; width: number; height: number } | null {
  const [first, ...rest] = shots.map((shot) => new Uint32Array(shot.data.buffer, shot.data.byteOffset, shot.width * shot.height));
  const { width, height } = shots[0]!;
  let [left, top, right, bottom] = [width, height, -1, -1];
  for (const other of rest)
    for (let p = 0; p < other.length; p++) {
      if (other[p] === first![p]) continue;
      const x = p % width;
      const y = Math.floor(p / width);
      if (x < left) left = x;
      if (x > right) right = x;
      if (y < top) top = y;
      if (y > bottom) bottom = y;
    }
  if (right < 0) return null;
  [left, top, right, bottom] = [Math.max(0, left - 2), Math.max(0, top - 2), Math.min(width - 1, right + 2), Math.min(height - 1, bottom + 2)];
  return { left, top, width: right - left + 1, height: bottom - top + 1 };
}
function crop(shot: Shot, { left, top, width, height }: { left: number; top: number; width: number; height: number }): Shot {
  const data = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) data.set(shot.data.subarray(((top + y) * shot.width + left) * 4, ((top + y) * shot.width + left + width) * 4), y * width * 4);
  return { width, height, data };
}
/** Üç kanalın her biri benzetimden geçer, sonra parlaklığa toplanır: tek satırlık ağırlık yeter. */
const weights = Object.values(sights).map((m) => [0, 1, 2].map((c) => 0.2126 * m[c]! + 0.7152 * m[3 + c]! + 0.0722 * m[6 + c]!) as [number, number, number]);
const linear = Float64Array.from({ length: 256 }, (_, i) => (i / 255 <= 0.04045 ? i / 255 / 12.92 : ((i / 255 + 0.055) / 1.055) ** 2.4));
/** Görüntünün her benzetimdeki parlaklığı, piksel piksel. */
const lights = ({ width, height, data }: Shot): Float64Array[] =>
  weights.map(([r, g, b]) => {
    const light = new Float64Array(width * height);
    for (let i = 0; i < light.length; i++) light[i] = Math.max(0, r * linear[data[i * 4]!]! + g * linear[data[i * 4 + 1]!]! + b * linear[data[i * 4 + 2]!]!);
    return light;
  });
/** Zemin, bütün görüntüde en sık görülen renktir. */
function groundOf(shot: Shot): Shot {
  const tally = new Map<number, number>();
  const pixels = new Uint32Array(shot.data.buffer, shot.data.byteOffset, shot.width * shot.height);
  for (let p = 0; p < pixels.length; p += 13) tally.set(pixels[p]!, (tally.get(pixels[p]!) ?? 0) + 1);
  const at = pixels.indexOf([...tally].sort((a, b) => b[1] - a[1])[0]![0]);
  return crop(shot, { left: at % shot.width, top: Math.floor(at / shot.width), width: 1, height: 1 });
}
/** Zeminle 3:1 karşıtlık yapan piksellerin haritası: renk silinince geriye kalan biçim. */
function shape(light: Float64Array, ground: number): Uint8Array {
  const [lighter, darker] = [(ground + 0.05) * 3 - 0.05, (ground + 0.05) / 3 - 0.05];
  return Uint8Array.from(light, (l) => (l >= lighter || l <= darker ? 1 : 0));
}
/** Biri dolu, öbürünün komşuları da boşsa biçim gerçekten değişmiştir. Yazının kenarındaki bir piksellik yumuşatma renkle oynar, o sayılmaz. */
function reshaped(one: Uint8Array, two: Uint8Array, width: number): number {
  let count = 0;
  for (let p = width + 1; p < one.length - width - 1; p++) {
    if (one[p] === two[p]) continue;
    const [here, there] = [one[p], two[p]];
    let [alone, solid] = [true, true];
    for (const row of [-width, 0, width]) for (const step of [-1, 0, 1]) {
      if (two[p + row + step] !== there) alone = false;
      if (one[p + row + step] !== here) solid = false;
    }
    if (alone || solid) count++;
  }
  return count;
}
/** Açıklığı gözle seçilecek kadar değişen piksel sayısı: soluklaşan yazı, açılan hale. */
function relit(one: Float64Array, two: Float64Array): number {
  let count = 0;
  for (let p = 0; p < one.length; p++) if ((Math.max(one[p]!, two[p]!) + 0.05) / (Math.min(one[p]!, two[p]!) + 0.05) >= 1.1) count++;
  return count;
}
/** Renkli görüntüde değişen piksel sayısı. */
function repainted(a: Shot, b: Shot): number {
  let count = 0;
  for (let i = 0; i < a.data.length; i += 4) if (Math.max(Math.abs(a.data[i]! - b.data[i]!), Math.abs(a.data[i + 1]! - b.data[i + 1]!), Math.abs(a.data[i + 2]! - b.data[i + 2]!)) > 12) count++;
  return count;
}
/** Durumu ya da tonu olan her bileşen: değer değişince renk silinse de biçim ya da yazı değişir. Liste matristen ve prop tiplerinden gelir. */
async function sight(): Promise<Outcome> {
  const problems: string[] = [];
  const wanted = values.yalniz?.split(',');
  const all = meanings().filter(({ component }) => wanted?.includes(component) ?? true);
  const stories = { storybook: await listed('storybook'), native: await listed('native') };
  let pairs = 0;
  // Renkli hâliyle de değişmeyen çift renk körlüğünün konusu değildir; hangileri olduğu yazılır.
  const still = new Set<string>();
  // Her sekme bir platformda kalır: hikâyeler sayfa yeniden yüklenmeden değişir.
  for (const platform of ['storybook', 'native'] as const) await each(all.filter((meaning) => (platform === 'storybook' ? meaning.web : meaning.native)).flatMap((meaning) => ['light', 'dark'].map((theme) => ({ meaning, theme }))), async ({ meaning: { component, id, prop, values, args, fades }, theme }, page) => {
    const seen: { value: string; image: Shot }[] = [];
    if (!page.url().startsWith(base)) await open(page, story(platform, plainest(stories[platform], id)));
    for (const value of values) {
      const failed = await showStory(page, { id: plainest(stories[platform], id), globals: { theme, motion: 'reduce' }, args: { ...args, [prop]: value } });
      if (failed) return void problems.push(`${component} ${names[platform]}, ${prop}=${value}: ${failed}`);
      // Yükleme göstergesi kısa beklemede görünmez, gecikmeyle gelir.
      await page.waitForTimeout(prop === 'loading' ? 1500 : 300);
      seen.push({ value: String(value), image: PNG.sync.read(await page.screenshot({ animations: 'disabled', caret: 'hide' })) });
    }
    const area = changed(seen.map(({ image }) => image));
    if (!area) return void still.add(`${component}.${prop}`);
    const shots = seen.map(({ value, image: whole }) => {
      const [image, ground] = [crop(whole, area), lights(groundOf(whole))];
      const light = lights(image);
      return { value, image, light, maps: light.map((each, at) => shape(each, ground[at]![0]!)) };
    });
    const alike = new Map<string, string[]>();
    for (const [i, a] of shots.entries())
      for (const b of shots.slice(i + 1)) {
        if (repainted(a.image, b.image) < 40) {
          still.add(`${component}.${prop} ${a.value}/${b.value}`);
          continue;
        }
        for (const [at, mode] of Object.keys(sights).entries()) {
          pairs++;
          // Soluklaşan hâl prop'un adı da olabilir, durumun değeri de: `disabled`, `status="disabled"`.
          const different = fades || a.value === 'disabled' || b.value === 'disabled' ? relit(a.light[at]!, b.light[at]!) : reshaped(a.maps[at]!, b.maps[at]!, a.image.width);
          if (different < 40) alike.set(`"${a.value}" ile "${b.value}"`, [...(alike.get(`"${a.value}" ile "${b.value}"`) ?? []), `${mode} ${different} piksel`]);
        }
      }
    for (const [which, where] of alike) problems.push(`${component} ${names[platform]}, ${prop}: ${which} yalnızca renkle ayrılıyor (${theme === 'dark' ? 'koyu' : 'açık'}; ${where.join(', ')})`);
  }, { viewport: { width: 420, height: 640 }, deviceScaleFactor: 2 });
  const counted = new Set(all.map(({ component }) => component)).size;
  return { summary: `Durumu ya da tonu olan ${counted} bileşen (${all.length} prop, iki platform) gri tonda ve üç renk körlüğünde, açık ve koyu modda biçimiyle ya da yazısıyla ayrılıyor (${pairs} karşılaştırma)${still.size ? `. Verilen değerle görünüşü değişmeyen, denenmeyen çiftler: ${[...still].sort().join(', ')}` : ''}`, problems: problems.sort() };
}

/** Tofy'nin duran karelerinin adları. React Native önizlemesinde sınıf adı yoktur, Tofy çizdiği dosyadan tanınır. */
const poses = (JSON.parse(readFileSync(join(root, 'packages/motion/generated/manifest.json'), 'utf8')) as { motions: { name: string }[] }).motions.map(({ name }) => name);
/** Akış boyunca her kareye bakılır: hareketin ortasında sayfa yana kaymaz, görünen Tofy bir taneyi geçmez. Beşte birinden soluk kare görünmez sayılır. */
const watch = (page: Page) => page.evaluate((names) => {
  const still = new RegExp(`/(${names.join('|')})(-[\\w-]{8})?\\.png`);
  const seen = { most: 1, where: '', wide: 0 };
  (window as unknown as { watched: typeof seen }).watched = seen;
  const visible = (el: Element) => {
    const box = el.getBoundingClientRect();
    if (box.width < 8 || box.right <= 0 || box.left >= innerWidth || box.bottom <= 0 || box.top >= innerHeight || !el.checkVisibility({ visibilityProperty: true })) return 0;
    let opacity = 1;
    for (let up: Element | null = el; up; up = up.parentElement) opacity *= Number(getComputedStyle(up).opacity);
    return opacity;
  };
  const frame = () => {
    seen.wide = Math.max(seen.wide, document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const found = new Set<Element>(document.querySelectorAll('.ds-character-stage'));
    for (const image of document.querySelectorAll('img')) if (still.test(image.src)) found.add(image.parentElement!.parentElement!);
    for (const group of document.querySelectorAll('svg > g[clip-path*="__lottie_element"]')) if (!group.closest('.ds-character-stage')) found.add(group.closest('svg')!.parentElement!.parentElement!);
    const now = [...found].map((el) => ({ el, opacity: visible(el) })).filter(({ opacity }) => opacity >= 0.2);
    if (now.length > seen.most) Object.assign(seen, { most: now.length, where: now.map(({ el, opacity }) => `${el.getAttribute('data-motion-name') ?? 'Tofy'} %${Math.round(opacity * 100)}`).join(' ve ') });
    requestAnimationFrame(frame);
  };
  frame();
}, poses);
/** Klavyeyle gezilir: odağın durduğu öğenin yarıdan fazlası yapışan bir çubuğun altında kalmaz. */
async function hiddenFocus(page: Page): Promise<string[]> {
  const hidden = new Set<string>();
  const seen = new Set<string>();
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(30);
    const stop = await page.evaluate(async () => {
      // Yüklü makinede pencere hâlâ kayıyor olabilir: örtülen, ekran durunca da örtülü kalandır.
      const moving = document.getAnimations().filter((motion) => motion.playState === 'running' && motion.effect?.getComputedTiming().iterations !== Infinity);
      await Promise.race([Promise.allSettled(moving.map((motion) => motion.finished)), new Promise((done) => setTimeout(done, 2000))]);
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const face = (el.matches('input') && el.closest('label')) || el;
      const box = face.getBoundingClientRect();
      const points = [box.top + Math.min(6, box.height / 4), box.top + box.height / 2, box.bottom - Math.min(6, box.height / 4)];
      // Yalnızca yapışan ya da üste açılan bir parçanın örttüğü sayılır: komşusunun altına giren harita işareti örtülmüş değildir.
      const floats = (hit: Element | null) => { for (let up = hit; up && !up.contains(face); up = up.parentElement) if (['fixed', 'sticky'].includes(getComputedStyle(up).position)) return true; return false; };
      const clear = points.filter((y) => y >= 0 && y <= innerHeight && !floats(document.elementFromPoint(box.left + box.width / 2, y))).length;
      return { name: (el.getAttribute('aria-label') || face.textContent || el.tagName).trim().slice(0, 40), at: `${el.tagName} ${el.id} ${Math.round(box.left + scrollX)} ${Math.round(box.top + scrollY)}`, clear: clear >= 2, taller: box.height > innerHeight / 2 };
    });
    if (!stop || seen.has(stop.at)) break;
    seen.add(stop.at);
    // Ekranın yarısından uzun parça (harita, tablo) zaten sığmaz; ona bakılmaz.
    if (!stop.clear && !stop.taller) hidden.add(stop.name);
  }
  return [...hidden];
}

/** Örnek ekranlar, bir çocuk ya da öğretmen gibi baştan sona kullanılır: telefon dik ve yatay, tablet, bilgisayar. */
async function screens(): Promise<Outcome> {
  const problems: string[] = [];
  /** Telefondaki kütüphane parmakla, web fareyle kullanılır. */
  const hit = (page: Page, target: Locator) => (page.url().startsWith(at('native')) ? target.tap() : target.click());
  const press = (page: Page, name: string | RegExp) => hit(page, page.getByRole('button', { name }).or(page.getByRole('radio', { name })).or(page.getByRole('tab', { name })).first());
  /** Çubuktaki düğme: ekranda aynı adı taşıyanların sonuncusu. */
  const answer = (page: Page, name: string) => hit(page, page.getByRole('button', { name, exact: true }).last());
  const see = (page: Page, text: string | RegExp) => page.getByText(text).first().waitFor({ timeout: 8000 });
  /** Sayfa ya da içindeki kayan kutu kaç piksel kaymış? */
  const scrolled = (page: Page) => page.evaluate(() => Math.round(Math.max(window.scrollY, ...[...document.querySelectorAll('body *')].map((el) => el.scrollTop))));
  /** Kaydırmadan bakılınca öğenin ortası görünüyor mu? */
  const uncovered = async (page: Page, name: RegExp) => page.getByRole('button', { name }).or(page.getByRole('radio', { name })).first().evaluate((el) => { const box = el.getBoundingClientRect(); const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2); return !!hit && el.contains(hit); });
  /** Sayfa ekrandan kaç piksel uzun? Kaydıran kutu hangisiyse onunki. */
  const tooTall = (page: Page) => page.evaluate(() => Math.max(...[...document.querySelectorAll('*')].filter((box) => box === document.scrollingElement || /auto|scroll/.test(getComputedStyle(box).overflowY)).map((box) => box.scrollHeight - box.clientHeight)));
  /** Ana buton kaydırmadan bütünüyle görünür: alt kenarı menünün ya da ekranın altında kalmaz. `also`: o genişlikteki akışta bakılan öbür pencereler. */
  const onFirst = async (page: Page, name: string, also: Record<number, [number, number][]>) => {
    const { width, height } = page.viewportSize()!;
    const isClear = () => page.getByRole('button', { name, exact: true }).first().evaluate((el) => { const box = el.getBoundingClientRect(); return el.contains(document.elementFromPoint(box.x + box.width / 2, box.bottom - 2)); });
    for (const [w, h] of [[width, height] as const, ...(also[width] ?? [])]) {
      await page.setViewportSize({ width: w, height: h });
      for (let tries = 0; !(await isClear()); tries++) {
        if (tries === 10) throw new Error(`"${name}" ${w} × ${h} px pencerede ilk ekranda değil`);
        await page.waitForTimeout(250);
      }
    }
    await page.setViewportSize({ width, height });
  };
  /** Sahne kartı kimin nerede konuştuğunu söyler. Yatay telefonda çizilmez: orada yer şıklarındır. */
  const scene = async (page: Page, name: RegExp) => { if (page.viewportSize()!.height >= 600) await page.getByRole('img', { name }).waitFor({ timeout: 8000 }); };
  type Step = [string, (page: Page) => Promise<unknown>];
  const flows: Record<string, Step[]> = {
    karsilama: [
      ['Tofy selam verir', (p) => see(p, /^Hi! I.m Tofy/)],
      ['pasaport açılır', async (p) => { await press(p, 'Open it'); await see(p, 'Where first?'); }],
      ['şehir seçilir', async (p) => { await press(p, 'London'); await see(p, 'Press your stamp'); }],
      ['damgayı basar', async (p) => { await press(p, 'Stamp it'); await see(p, 'London is in!'); }],
      ['söz verilen pasaport açılır', async (p) => { await press(p, 'Open passport'); await see(p, 'My passport'); }],
      ['sıradaki şehre gidilir', async (p) => { await p.waitForTimeout(500); await press(p, 'Go to Istanbul'); await see(p, 'Reading is first.'); }],
    ],
    soru: [
      ['soru görünür', (p) => see(p, 'What is the talk about?')],
      ['kimin nerede konuştuğu görünür', (p) => scene(p, /^Cairo: A woman/)],
      // Yeri basışın hemen ardından ölçülür: sonraki adımlardan önce odak gezdirilir, sayfa kayar.
      ['yanlış şık, çubuğun altında kalmaz', async (p) => { await press(p, /A science fair/); for (let tries = 0; !(await uncovered(p, /A science fair/)); tries++) { if (tries === 12) throw new Error('geri bildirim çubuğu basılan şıkkı örtüyor'); await p.waitForTimeout(250); } }],
      ['"Not yet" der, cevabı söylemez', async (p) => { await see(p, /Not yet/); if (await p.locator('[data-status=correct], [data-status=revealed]').count()) throw new Error('ilk yanlışta doğru şık açıldı'); }],
      ['yeniden dinler', (p) => answer(p, 'Listen')],
      ['doğru şık', async (p) => { await p.waitForTimeout(500); await press(p, /A school trip/); }],
      ['sonraki soru, sahne yerinde kalır', async (p) => { await press(p, 'Next'); await see(p, 'When does the bus leave?'); await scene(p, /^Cairo: A woman/); }],
      ['ipucu daha görünmez', async (p) => { await p.waitForTimeout(500); if (await p.getByRole('button', { name: 'Show a hint' }).count()) throw new Error('ilk yanlıştan önce ipucu butonu var'); }],
      ['ilk yanlış', async (p) => { await press(p, /At eight/); await see(p, /Not yet/); }],
      ['yeniden dinler', (p) => answer(p, 'Listen')],
      ['ikinci yanlış', async (p) => { await p.waitForTimeout(500); await press(p, /At ten/); await p.waitForTimeout(900); }],
      ['ipucu açık gelir, dinle butonu ve kalan şık görünür', async (p) => { await answer(p, 'Show a hint'); await see(p, 'It is after eight.'); await p.waitForTimeout(600); for (const name of [/^Listen to/, /At nine/]) if (!(await uncovered(p, name))) throw new Error(`ipucu açılınca ${name} görünmüyor`); }],
      ['doğru şık', async (p) => { await p.waitForTimeout(500); await press(p, /At nine/); }],
      ['son soru', async (p) => { await press(p, 'Next'); await see(p, 'What do the children bring?'); await p.waitForTimeout(500); await press(p, /A hat/); }],
      ['görev biter', async (p) => { await press(p, 'Next'); await see(p, 'Task done!'); }],
      ['baştan başlar', async (p) => { await press(p, 'Go on'); await see(p, 'What is the talk about?'); }],
    ],
    cevap: [
      ['Tofy cevaptan önce ekranda değil', async (p) => { await see(p, 'It is raining. What do you need?'); if (await p.locator('.ds-character-stage').count()) throw new Error('Tofy cevap verilmeden ekranda'); }],
      // Yanlış şık alt sıradadır: çubuk en çok ona yaklaşır.
      ['basınca ekran kaymaz, dört şık da görünür', async (p) => { await press(p, 'hat'); await see(p, /Not yet/); await p.waitForTimeout(900); const by = await scrolled(p); if (by) throw new Error(`şıkka basınca ekran ${by} px kaydı`); for (const name of [/umbrella/, /suitcase/, /hat/, /key/]) if (!(await uncovered(p, name))) throw new Error(`çubuk ${name} şıkkını örtüyor`); }],
      ['yeniden dinler', (p) => answer(p, 'Listen')],
      ['doğru şık, sahne yerinde kalır', async (p) => { await p.waitForTimeout(500); await press(p, 'umbrella'); await p.getByRole('button', { name: 'Next', exact: true }).waitFor(); await scene(p, /^London: /); }],
      ['geçilir', (p) => press(p, 'Next')],
    ],
    konusma: [
      ['Tofy konuşmadan önce ekranda değil', async (p) => { await see(p, 'Listen, then say it.'); if (await p.locator('.ds-character-stage').count()) throw new Error('Tofy söz söylenmeden ekranda'); }],
      ['çocuk konuşurken Tofy mikrofonun yanında dinler, mikrofon yerinden oynamaz', async (p) => {
        const placeOf = async (name: string | RegExp) => { const { x, y } = (await p.getByRole('button', { name }).first().boundingBox())!; return `${Math.round(x)}, ${Math.round(y)}`; };
        const before = await placeOf(/^Tap and say/);
        await press(p, /^Tap and say/);
        await see(p, /Your turn/);
        await p.locator('.ds-speak-button__character, img[src*="/listen"], svg > g[clip-path*="__lottie_element"]').first().waitFor();
        await p.waitForTimeout(600);
        const after = await placeOf('Tap when you finish');
        if (after !== before) throw new Error(`mikrofon ${before} yerinden ${after} yerine kaydı`);
      }],
      ['birinci duyulmayış', async (p) => { await press(p, 'Tap when you finish'); await see(p, 'Let’s say it once more.'); }],
      ['ikinci duyulmayış, kelime parçalanır', async (p) => { await p.waitForTimeout(2200); await press(p, /^Tap and say/); await see(p, /Your turn/); await press(p, 'Tap when you finish'); await see(p, 'Let’s say it slowly.'); await see(p, 'brel'); }],
      ['duyulur', async (p) => { await p.waitForTimeout(2600); await press(p, /^Tap and say/); await see(p, /Your turn/); await press(p, 'Tap when you finish'); await see(p, /That.s .umbrella/); }],
      ['sonraki kelime', async (p) => { await press(p, 'Next'); await see(p, 'suitcase'); }],
    ],
    'gun-sonu': [
      ['bugünün izi, ana buton ilk ekranda', async (p) => { await see(p, 'Today in Tokyo'); await onFirst(p, 'Finish the day', { 390: [[360, 640], [768, 1024]], 1280: [[1366, 650]] }); }],
      ['gün biter, "bir tane daha" denmez', async (p) => { await press(p, 'Finish the day'); await see(p, /That.s all for today!/); if (await p.getByText(/one more|again|keep going/i).count()) throw new Error('günü uzatan söz var'); }],
      ['veda', (p) => press(p, /^Bye/)],
    ],
    pasaport: [
      ['pasaport', (p) => see(p, /Deniz|passport|Passport/)],
      ['ana buton ilk ekranda, damgayı basar', async (p) => { await onFirst(p, 'Stamp it', { 390: [[360, 800], [768, 1024]] }); await press(p, 'Stamp it'); await see(p, 'New York is in!'); }],
      ['yolculuk', (p) => press(p, 'Journey')],
      ['bugün, ekranda tek pati', async (p) => { await press(p, 'Today'); await see(p, 'Writing is next.'); const marks = await p.locator('.ds-surface__emblem, .ds-skill-progress').count(); if (marks > 1) throw new Error(`bugünün sayfasında ${marks} pati var`); }],
      ['şehre girer', (p) => press(p, 'Open Tokyo')],
    ],
    'ebeveyn-raporu': [
      ['haftanın cümlesi ve biten görevlerin sayısı', async (p) => { await see(p, 'Deniz can follow a short talk about a trip.'); await see(p, '14 tasks this week'); }],
      ['geçen hafta kendi cümlesi ve sayısıyla gelir', async (p) => {
        const pick = (week: string) => p.getByRole('radio', { name: week }).first().click({ force: true });
        await pick('Last week');
        await see(p, 'Deniz can name the rooms of a house.');
        await see(p, '11 tasks last week');
        await pick('This week');
      }],
      ['etkinlik açılır', async (p) => { await press(p, /The school trip/); await see(p, 'New words in this task'); }],
    ],
    ayarlar: [
      ['sesler', (p) => see(p, 'Sound effects')],
      ['tema yerinde döner', async (p) => {
        const ink = () => p.getByText('Sound effects').first().evaluate((element) => getComputedStyle(element).color);
        const before = await ink();
        // Ekran zaten koyuysa öteki seçilir: aranan, seçimin rengi değiştirmesidir.
        for (const look of ['Dark', 'Light']) {
          await p.getByRole('radio', { name: look }).first().click({ force: true });
          await p.waitForTimeout(400);
          if ((await ink()) !== before) return;
        }
        throw new Error('seçim rengi değiştirmedi');
      }],
      ['haritada ne olduğu sayılır', async (p) => { for (const thing of ['3 stamps', '48 words', '6 reports']) await see(p, thing); }],
      ['silme sorulur, neyin gideceği pencerede de yazar', async (p) => { await press(p, 'Delete the map'); await see(p, 'Delete Deniz’s map?'); if ((await p.getByText('48 words').count()) < 2) throw new Error('pencerede neyin gideceği yazmıyor'); }],
      ['harita silinir', async (p) => { await p.getByRole('button', { name: 'Delete the map' }).last().click(); await see(p, /The map is deleted/); }],
    ],
    'sinif-formu': [
      ['eksikler sayılır', async (p) => { await press(p, 'Save the class'); await see(p, '2 things to fix'); }],
      ['özet satırı alana götürür; ad yazılınca alanın iletisi kalkar, özetteki satır düzeldiğini söyler', async (p) => {
        const asked = p.getByText('Write a name.');
        const before = await asked.count();
        await p.getByRole('button', { name: /Class name/ }).first().click();
        await p.waitForFunction(() => document.activeElement?.matches('input, textarea'), undefined, { timeout: 4000 });
        await p.keyboard.type('Class 4A');
        await see(p, '1 thing to fix');
        for (let tries = 0; (await asked.count()) >= before; tries++) {
          if (tries === 16) throw new Error('alanın altındaki ileti kalkmadı');
          await p.waitForTimeout(250);
        }
      }],
      ['seviye seçilir', async (p) => { await p.getByRole('button', { name: /Level/ }).or(p.getByRole('combobox', { name: /Level/ })).last().click(); await p.getByRole('option', { name: 'Short stories' }).or(p.getByRole('radio', { name: 'Short stories' })).first().click(); }],
      ['sunucunun hatası alanın altındadır', async (p) => { await press(p, 'Save the class'); await see(p, 'You have another class with this name.'); }],
      ['kaydedilir: form satıra katlanır, odak o satırdadır, altında katılma kodu durur', async (p) => {
        await p.getByRole('textbox', { name: /Class name/ }).fill('Class 4B');
        await press(p, 'Save the class');
        await see(p, 'RIVER 27');
        await p.waitForFunction(() => document.activeElement?.getAttribute('aria-label')?.startsWith('Class 4B'), undefined, { timeout: 4000 });
      }],
      ['form geri açılır, kod yerini silme kartına bırakır', async (p) => { await press(p, 'Change'); await see(p, 'The join code stays the same.'); await p.getByText('RIVER 27').first().waitFor({ state: 'detached', timeout: 4000 }); }],
      ['silme sorulur', async (p) => { await press(p, 'Delete the class'); await see(p, 'Delete Class 4B?'); }],
      ['sınıf silinir', async (p) => { await p.getByRole('button', { name: 'Delete the class' }).last().click(); await see(p, /Class 4B is deleted/); }],
    ],
sinif: [
      ['sınıf görünür', (p) => see(p, '17 children')],
      ['arama, görevin kime gideceğini de seçer', async (p) => { await p.getByPlaceholder('Find a child').fill('De'); await see(p, 'Give a task to 2 children'); await p.getByPlaceholder('Find a child').fill('Deniz'); await see(p, 'Give a task to Deniz'); }],
      ['görev verilir', async (p) => { await press(p, 'Give a task to Deniz'); await answer(p, 'Give the task'); await see(p, 'The task is on its way to Deniz.'); }],
      ['çocuk sorulmadan çıkar, bildirim geri getirir', async (p) => { await press(p, 'More for Deniz'); await hit(p, p.getByRole('menuitem', { name: 'Take out of the class' })); await see(p, 'No match.'); await press(p, 'Bring Deniz back'); await see(p, 'Give a task to Deniz'); }],
      ['yeni cevaplara bakılır, sayısı gider', async (p) => { await press(p, 'Tasks'); await press(p, /^Who finished: The blue boat, 2 new/); await see(p, 'Ada, Leyla'); await p.keyboard.press('Escape'); await p.getByRole('button', { name: 'Who finished: The blue boat', exact: true }).waitFor(); }],
      ['dosya raftan iner, geri gelir', async (p) => { await press(p, 'Files'); await press(p, /the-farm\.pdf/); await see(p, 'the-farm.pdf is off the shelf.'); await press(p, 'Bring it back'); await see(p, 'the-farm.pdf'); }],
      ['yapılanlar geçmişte yazar', async (p) => { await press(p, 'History'); await see(p, 'Deniz is back in the class'); await see(p, 'The school trip, part two is ready for Deniz'); }],
    ],
    oyunlar: [
      ['oyunlar ve rafın başlığı ilk ekrandadır', async (p) => {
        await see(p, 'Play with today’s words.');
        const { width, height } = p.viewportSize()!;
        const shelf = (await p.getByText('Listen and watch').last().boundingBox())!;
        if (height >= 600 && shelf.y + shelf.height > height) throw new Error('rafın başlığı ilk ekranın altında kaldı');
        if (width >= 1280 && !(await uncovered(p, /How Lake Van was made/))) throw new Error('rafın son kartı ilk ekranda görünmüyor');
      }],
      ['harfler ve aranacak kelimeler ilk ekrandadır', async (p) => {
        for (const [game, task, last] of [[/^Spell Sprint/, 'Listen. Then tap the letters.', /^Letter k/], [/^Hidden Objects/, 'Tap the things in the picture.', /^boat/i]] as const) {
          await press(p, game);
          await see(p, task);
          await p.waitForTimeout(600);
          if (!(await uncovered(p, last))) throw new Error(`"${task}" oyununda basılacaklar ilk ekranın altında kaldı`);
          await press(p, 'Back');
          await see(p, 'Play with today’s words.');
        }
      }],
      ['oyun gelince adı yerinden oynamaz, geri dönüş yolu hep durur', async (p) => {
        // Adın yeri sayfasına göre ölçülür: sayfa içeri kayarken de değişmez.
        const places = p.evaluate((name) => new Promise<number[]>((done) => {
          const seen = new Set<number>();
          const start = performance.now();
          const frame = () => {
            const title = [...document.querySelectorAll('h1')].find((el) => el.textContent === name);
            let sheet = title?.parentElement;
            while (sheet && sheet.offsetWidth < innerWidth) sheet = sheet.parentElement;
            if (title && sheet) seen.add(Math.round(title.getBoundingClientRect().left - sheet.getBoundingClientRect().left));
            if (performance.now() - start < 2500) requestAnimationFrame(frame);
            else done([...seen]);
          };
          frame();
        }), 'Match the Words');
        await press(p, /^Match the Words/);
        await see(p, 'Tap a picture. Then tap its word.');
        await p.getByRole('button', { name: 'Back', exact: true }).waitFor();
        const seen = await places;
        if (!seen.length || Math.max(...seen) - Math.min(...seen) > 1) throw new Error(`oyun gelince adı kayıyor: ${seen.join(' → ') || 'başlık bulunamadı'} px`);
        if (await p.locator('.ds-character-stage').count()) throw new Error('Tofy oyun sürerken ekranda');
      }],
      ['uymayan çift oyunu durdurmaz', async (p) => { await press(p, /^map/); await answer(p, 'hat'); await see(p, 'Not a pair yet.'); }],
      ['bütün çiftler bulunur', async (p) => { for (const word of ['key', 'map', 'hat']) { await p.waitForTimeout(1400); await press(p, new RegExp(`^${word}`)); await hit(p, p.getByRole('button', { name: new RegExp(`^${word}`) }).last()); } await see(p, 'Every picture has its word.'); }],
      ['biten oyun kartında yazar', async (p) => { await answer(p, 'Back to games'); await see(p, 'Done'); }],
      ['sıra bozukken kareler söyler, "Check" yerinde kalır', async (p) => { await press(p, /^Story Order/); await see(p, 'We get on the bus.'); await press(p, 'Check'); await see(p, 'Not yet'); if (!(await uncovered(p, /^Check$/))) throw new Error('"Check" görünmüyor'); }],
      ['kareler yer değiştirir, sıra doğru olur', async (p) => { for (let turn = 0; turn < 2; turn++) { await press(p, 'Move later: We get on the bus.'); await p.waitForTimeout(500); } await press(p, 'Check'); await see(p, 'That’s the right order.'); }],
      ['yarım kalan oyundan soru sorulmadan dönülür', async (p) => { await answer(p, 'Back to games'); await press(p, /^Flashcards/); await press(p, 'Again'); await p.waitForTimeout(500); await press(p, 'Back'); await see(p, 'Play with today’s words.'); }],
      ['öykünün önce sorusu okunur', async (p) => { await press(p, /The school trip/); await see(p, 'When does the bus leave?'); }],
      ['öykü çalar', async (p) => { await answer(p, 'Play'); await p.getByRole('button', { name: 'Pause', exact: true }).waitFor(); }],
    ],
    'aile-hesabi': [
      ['başlık, üç adım ve buton tek bloktur, blok ekranın ortasındadır', async (p) => {
        const boxOf = async (part: Locator) => (await part.first().boundingBox())!;
        const [title, first, last, start] = [await boxOf(p.getByRole('heading', { name: 'Family account' })), await boxOf(p.getByText('Your sign-in')), await boxOf(p.getByText('Colors, language and reports.')), await boxOf(p.getByRole('button', { name: 'Start', exact: true }))];
        const above = Math.round(Math.min(title.y, first.y));
        const below = Math.round(p.viewportSize()!.height - start.y - start.height);
        const between = Math.round(start.y - last.y - last.height);
        if (between > 64 || Math.abs(above - below) > 48) throw new Error(`blok dağınık: üstte ${above}, altta ${below}, son adımla buton arasında ${between} px boş`);
      }],
      ['ana buton ilk ekrandadır, kapı bir yetişkin ister', async (p) => { if (!(await uncovered(p, /^Start$/))) throw new Error('"Start" ilk ekranda görünmüyor'); await press(p, 'Start'); await see(p, 'The family account is for a grown-up.'); }],
      ['doğru cevap kurulumu açar', async (p) => {
        const [, a, b] = /(\d+)\s×\s(\d+)/.exec(await p.getByText(/^What is/).first().innerText())!;
        for (const digit of String(Number(a) * Number(b))) await answer(p, digit);
        await answer(p, 'Check');
        await see(p, 'Email and password');
      }],
      ['hata yazılan alandan çıkınca gelir, boş alana söylenmez', async (p) => {
        const email = p.getByRole('textbox', { name: /^Email/ });
        await email.fill('deniz@');
        await email.blur();
        await see(p, 'Write the full address, with @ and a dot.');
        if (await p.getByText('Follow both rules below.').count()) throw new Error('boş bırakılan şifreye hata söylendi');
      }],
      ['kod gider', async (p) => {
        await p.getByRole('textbox', { name: /^Email/ }).fill('deniz@example.com');
        await p.getByLabel('Password', { exact: true }).fill('example-2026');
        await press(p, 'Send me a code');
        await see(p, /We sent it to deniz@example.com/);
      }],
      ['yanlış kod yerinde söylenir, uyarı kaydırmadan görünür', async (p) => {
        await p.getByRole('textbox', { name: /^Code from the email/ }).fill('000000');
        await see(p, /This is not the code we sent/);
        const box = (await p.getByText(/This is not the code we sent/).last().boundingBox())!;
        if (box.y < 0 || box.y + box.height > p.viewportSize()!.height) throw new Error('uyarı ekranın dışında kaldı');
      }],
      ['kod beklenirken geri dönülür: adres yerinde, odak onda', async (p) => {
        const email = p.getByRole('textbox', { name: /^Email/ });
        await press(p, 'Back');
        await email.waitFor();
        if ((await email.inputValue()) !== 'deniz@example.com' || !(await email.evaluate((field) => field === document.activeElement))) throw new Error('adres düzeltilmeye hazır değil');
        await press(p, 'Send me a code');
        await see(p, /We sent it to deniz@example.com/);
      }],
      ['doğru kod sonraki adımı kendisi açar', async (p) => { await p.getByRole('textbox', { name: /^Code from the email/ }).fill('123456'); await see(p, 'Learning time'); }],
      ['geri dönünce yazılanlar durur, kod yeniden istenmez', async (p) => {
        await press(p, 'Back');
        await see(p, 'This address is confirmed.');
        if ((await p.getByRole('textbox', { name: /^Email/ }).inputValue()) !== 'deniz@example.com') throw new Error('e-posta silindi');
        await press(p, 'Continue');
        await see(p, 'Learning time');
      }],
      ['eksikler sayılır', async (p) => { await p.waitForTimeout(500); await press(p, 'Continue'); await see(p, '2 things to fix'); }],
      ['yazarken ekran çevrilir: odak ve yazı yerinde kalır, düzelen alan sayılmaz', async (p) => {
        const { width, height } = p.viewportSize()!;
        const nickname = p.getByRole('textbox', { name: /^Nickname/ });
        await nickname.fill('Ad');
        for (const turned of [{ width: height, height: width }, { width, height }]) { await p.setViewportSize(turned); await p.waitForTimeout(300); }
        await p.keyboard.type('a');
        if ((await nickname.inputValue()) !== 'Ada') throw new Error('ekran çevrilince form yeniden kuruldu');
        await see(p, '1 thing to fix');
      }],
      ['resim de seçilince eksik kalmaz', async (p) => { await press(p, 'Picture: Cat'); await p.getByText('1 thing to fix').waitFor({ state: 'hidden' }); await press(p, 'Continue'); await see(p, 'Your choices'); }],
      ['dil yerinde değişir', async (p) => { await p.waitForTimeout(500); for (const [language, title] of [['Türkçe', 'Seçtikleriniz'], ['English', 'Your choices']] as const) { await p.getByRole('radio', { name: language }).click({ force: true }); await see(p, title); } }],
      ['hesap kurulur, sıra çocuktadır', async (p) => { await press(p, 'Create the account'); await see(p, 'Ada is next.'); await p.waitForTimeout(600); if (!(await uncovered(p, /^Open the map$/))) throw new Error('"Open the map" ilk ekranda görünmüyor'); }],
    ],
    'ogretmen-paneli': [
      ['sınıf görünür', (p) => see(p, /^6 children/)],
      ['görev, seçilen çocuğun kelimeleriyle gelir', async (p) => { await hit(p, p.getByRole('checkbox', { name: /^Select Deniz/ }).first()); await press(p, 'Give a task to 1 child'); await see(p, 'Cards with these 2 words'); }],
      ['kelime tek dokunuşla çıkar', async (p) => { await hit(p, p.getByText('museum', { exact: true }).last()); await see(p, 'Cards with this word'); }],
      ['görev verilir, çocuğun satırında yazar', async (p) => { await answer(p, 'Give the task'); await see(p, /^On its way$/); }],
      ['çubuğa basılır, o soruda yardım isteyenler gelir', async (p) => { await p.waitForTimeout(600); await press(p, 'Report'); await press(p, /^Main idea/); await see(p, 'Tell the story in one sentence.'); await see(p, 'Give a task to 3 children'); }],
      ['kelime sorusunda çocukların kelimeleri de yazar', async (p) => { await press(p, /^Words in context/); await see(p, 'island, seal'); }],
      ['sayfa basılır, sonucu kartında yazar', async (p) => { await press(p, 'To print'); await press(p, /^Print, Word cards/); await see(p, /^Sent to the printer$/); await p.getByRole('button', { name: /^Print again, Word cards/ }).waitFor(); }],
      ['rapor 1280 × 800 ekrana kaydırmadan sığar, kalabalık sınıfta da', async (p) => {
        if (p.viewportSize()!.width !== 1280) return;
        for (const name of ['default', 'full-class']) {
          await open(p, p.url().replace(/--[\w-]+/, `--${name}`));
          await watch(p);
          await press(p, 'Report');
          await see(p, 'island, seal');
          const rest = await tooTall(p);
          if (rest > 0) throw new Error(`"${name}" ekrandan ${rest} px uzun`);
        }
      }],
      ['yeni sınıfta listenin yerinde kare kod, kod ve kopyalama butonu durur', async (p) => {
        await open(p, p.url().replace(/--[\w-]+/, '--new-class'));
        await watch(p);
        await see(p, 'RIVER 27');
        await p.getByRole('img', { name: 'Scan to join Class 4B' }).waitFor();
        if (!(await uncovered(p, /^Copy the code$/))) throw new Error('"Copy the code" ilk ekranda görünmüyor');
      }],
    ],
  };
  let steps = 0;
  // Koyu mod düzeni değiştirmez: yatay telefon ve tablet yalnızca açık modda oynanır.
  const windows: [number, number, string[]][] = [[390, 844, ['light', 'dark']], [1280, 800, ['light', 'dark']], [844, 390, ['light']], [1180, 820, ['light']]];
  const wanted = values.yalniz?.split(',');
  const jobs = Object.keys(flows).filter((id) => wanted?.includes(id) ?? true).flatMap((id) => (['storybook', 'native'] as const).flatMap((platform) => windows.flatMap(([width, height, themes]) => themes.map((theme) => ({ id, platform, width, height, theme })))));
  await each(jobs, async ({ id, platform, width, height, theme }, page) => {
    const where = `${id}, ${names[platform]}, ${width} × ${height} px, ${theme === 'dark' ? 'koyu' : 'açık'}`;
    const failed = (error: Error) => problems.push(`${where}: ${error.message.slice(0, 200)}`);
    page.on('pageerror', failed);
    page.setDefaultTimeout(8000);
    await page.setViewportSize({ width, height });
    await open(page, story(platform, `ekranlar-${id}--default`, `theme:${theme}`));
    await watch(page);
    for (const [what, act] of flows[id]!) {
      try {
        await page.waitForTimeout(400);
        await act(page);
        steps++;
        // Klavye web'dedir; düzen moda bağlı olmadığı için açık modda gezilir.
        if (platform !== 'storybook' || theme !== 'light') continue;
        await page.waitForTimeout(600);
        for (const name of await hiddenFocus(page)) problems.push(`${where}: "${what}" adımında odaktaki "${name}" örtülüyor`);
      } catch (error) {
        problems.push(`${where}: "${what}" olmadı: ${String(error).split('\n')[0]!.slice(0, 160)}`);
        break;
      }
    }
    const { most, where: which, wide } = await page.evaluate(() => (window as unknown as { watched: { most: number; where: string; wide: number } }).watched);
    if (wide > 0) problems.push(`${where}: akış sırasında yana ${wide} px taşma`);
    if (most > 1) problems.push(`${where}: aynı anda ${most} Tofy görünüyor (${which})`);
    page.off('pageerror', failed);
  }, { hasTouch: true });
  const played = [...new Set(jobs.map(({ id }) => id))];
  return { summary: `${played.length} ekranın akışı (${played.join(', ')}) iki platformda, dik ve yatay telefonda, tablette ve bilgisayarda, açık ve koyu modda baştan sona oynandı; taşma yok, odak örtülmüyor, aynı anda en fazla bir Tofy var (${steps} adım)`, problems };
}

/** Soru yalnızca klavyeyle çözülür: oklar gezer, boşluk seçer, odak geri bildirime geçer. */
async function keyboard(): Promise<Outcome> {
  const problems: string[] = [];
  await each([0], async (_, page) => {
    await open(page, story('storybook', 'ekranlar-soru--default'));
    const focused = () => page.evaluate(() => { const el = document.activeElement as HTMLInputElement | null; return el?.getAttribute('aria-label') ?? el?.closest('label')?.textContent ?? el?.textContent ?? ''; });
    let reached = '';
    for (let i = 0; i < 12 && !/school trip/.test(reached); i++) { await page.keyboard.press('Tab'); reached = await focused(); }
    if (!/school trip/.test(reached)) return void problems.push(`Tab ilk şıkka ulaşmadı, son durak: ${reached}`);
    await page.keyboard.press('ArrowDown');
    if (await page.getByText(/Not yet/).count()) problems.push('Ok tuşu cevap verdi; yalnızca odağı taşımalı');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('Space');
    await page.waitForTimeout(1500);
    if ((await focused()) !== 'Next') problems.push(`Doğru cevaptan sonra odak "Next" butonunda değil: ${await focused()}`);
    await page.keyboard.press('Enter');
    await page.getByText('When does the bus leave?').first().waitFor({ timeout: 5000 }).catch(() => problems.push('Enter sonraki soruya geçirmedi'));
  });
  return { summary: 'Soru yalnızca klavyeyle dinlendi, cevaplandı ve geçildi; ok tuşu cevap vermedi', problems };
}

/** Sayfa denemeleri `--yalniz Button,Chip` verilirse yalnızca bu bileşenlere bakar. Sayfası olmayan bileşen sorun olarak yazılır, ötekilerin denemesi sürer. */
async function documented(problems: string[]) {
  const { entries } = (await (await patientFetch(`${at('storybook')}/index.json`)).json()) as { entries: Record<string, unknown> };
  const wanted = values.yalniz ? components.filter(({ name }) => values.yalniz!.split(',').includes(name)) : components;
  const written = wanted.filter(({ name }) => `${kebab(name)}--belge` in entries);
  problems.push(...wanted.filter((item) => !written.includes(item)).map(({ name }) => `${name}: belge sayfası yok`));
  return written;
}
const docs = (id: string, globals = '') => `${at('storybook')}/iframe.html?viewMode=docs&id=${id}--belge${globals && `&globals=${globals}`}`;
const sections = ['ne-zaman', 'ornek', 'parcalar', 'olculer', 'cesitler', 'kurallar', 'davranis', 'hareket', 'metin', 'erisilebilirlik', 'kod', 'proplar', 'baglar'];
/**
 * Her bileşen sayfasında on üç bölüm sırayla vardır, kuralların iki yanı da çizilmiştir, canlı örneğin kodu zorunlu prop'u atlamaz.
 * Kod kutusu dosyanın aynısını kopyalar: 1280 px'te iki platform yan yana, 390 px'te sekmededir.
 * Bağları bölümünde bileşen, geçtiği gerçek ekranda işaretlidir; örnek ekranların hiçbirinde görünmeyen bunu yazar.
 */
async function pages(): Promise<Outcome> {
  const problems: string[] = [];
  const graph = new Graph(Graph.ofPieces(await readLinks(process.env.DS_BRAND)));
  let marked = 0;
  const api = readApi();
  let rules = 0;
  let copied = 0;
  let live = 0;
  const items = await documented(problems);
  await each(items, async ({ name, web, native, motion }, page) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(docs(kebab(name)));
    await page.locator('#kod').waitFor({ timeout: 30_000 });
    const found = await page.evaluate(() => ({
      ids: [...document.querySelectorAll('section[id], [id].doc-section')].map((el) => el.id),
      pairs: [...document.querySelectorAll('.doc-rule')].map((rule) => [...rule.querySelectorAll('.doc-live, iframe')].filter((el) => el.tagName === 'IFRAME' || el.childElementCount > 0).length),
      moments: document.querySelectorAll('.doc-motion__moment').length,
      props: document.querySelectorAll('#proplar tbody tr').length,
      play: document.querySelector('.doc-play__code pre')?.textContent,
      leaks: /\/(?:home|runner|Users)\/\S*/.exec(document.querySelector('.doc-page')?.textContent ?? '')?.[0],
    }));
    if (found.leaks) problems.push(`${name}: sayfada derleme makinesinin yolu yazıyor: ${found.leaks.slice(0, 80)}`);
    if (found.play !== undefined) {
      live++;
      const code = found.play ?? '';
      const part = /<([A-Z]\w*)/.exec(code)?.[1];
      const missing = (api[name]!.parts.find((type) => type.name === part)?.props ?? []).filter(({ name: prop, required, only }) => required && !only && (prop === 'children' ? !code.includes('</') : !new RegExp(`(?:\\s|\\* )${prop}[=:\\s/>]`).test(code)));
      if (missing.length) problems.push(`${name}: canlı örneğin kodunda zorunlu prop yok: ${missing.map(({ name: prop }) => prop).join(', ')}`);
    }
    const order = found.ids.filter((section) => sections.includes(section));
    if (order.join() !== sections.join()) problems.push(`${name}: bölümler ${order.join(', ')}`);
    if (found.pairs.length < 3 || found.pairs.some((count) => count < 2)) problems.push(`${name}: çizilmiş doğru-yanlış çifti ${found.pairs.filter((count) => count >= 2).length}/${found.pairs.length}`);
    if (!motion.startsWith('Yok') && !found.moments) problems.push(`${name}: matriste hareketi var, sayfasında yok`);
    if (!found.props) problems.push(`${name}: prop tablosu boş`);
    rules += found.pairs.length;
    const file = ['', '.web', '.native'].map((part) => join(root, `apps/docs/src/components/${name}/${name}${part}.example.tsx`)).find(existsSync)!;
    const example = readFileSync(file, 'utf8').trim();
    const box = page.locator('#kod');
    for (const width of web && native ? [1280, 390] : [1280]) {
      await page.setViewportSize({ width, height: 900 });
      const beside = web && native && width === 1280;
      await box.locator('.doc-source').nth(beside ? 1 : 0).waitFor({ timeout: 8000 });
      if ((await box.locator('.doc-source').count()) !== (beside ? 2 : 1)) problems.push(`${name}, ${width} px: iki kod ${beside ? 'yan yana değil' : 'sekmede değil'}`);
      for (const [on, title, platform] of [[web, 'React (web)', 'web'], [native, 'React Native', 'native']] as const) {
        if (!on) continue;
        if (width === 390) await box.locator('label').filter({ hasText: new RegExp(`^${title.replace(/[()]/g, '\\$&')}$`) }).click();
        const source = beside ? box.locator('.doc-source').filter({ has: page.getByRole('heading', { name: title, exact: true }) }) : box.locator('.doc-source');
        await source.getByRole('button', { name: /Kopyala/ }).click();
        await page.waitForFunction(() => 'copied' in window);
        const text = await page.evaluate(() => { const { copied } = window as unknown as { copied: string }; delete (window as { copied?: string }).copied; return copied; });
        if (text.trim() !== branded(platformCode(example, platform))) problems.push(`${name}, ${width} px: kopyalanan ${title} kodu dosyadakiyle aynı değil`);
        else copied++;
      }
    }
    const isUsed = Boolean(ways[name]?.screen) || graph.reach(name).some(({ layer }) => layer === 'screen');
    const [sign, missing] = !isUsed ? [':scope > .doc-lineage__none', 'hiçbir ekranda görünmediği yazmıyor'] : ways[name]?.brief ? ['.doc-glimpse iframe', 'geçtiği ekran yok'] : ['.doc-glimpse .doc-ring', 'geçtiği gerçek ekranda işaretli değil'];
    await page.locator('.doc-ties').scrollIntoViewIfNeeded();
    if (!(await page.locator('.doc-ties').locator(sign).first().waitFor({ state: 'attached', timeout: 30_000 }).then(() => true, () => false))) problems.push(`${name}: ${missing}`);
    else if (isUsed) marked++;
    // Sekmeler tek panoyu paylaşır; her sayfa kendi panosuna yazar.
  }, { viewport: { width: 1280, height: 900 } }, (context) => context.addInitScript(() => Object.defineProperty(Clipboard.prototype, 'writeText', { value: (text: string) => { (window as unknown as { copied: string }).copied = text; return Promise.resolve(); } })));
  return { summary: `${items.length} bileşen sayfasının hepsinde on üç bölüm sırayla var; ${rules} doğru-yanlış çifti çizili; kod ${copied} kez kopyalandı, hepsi dosyanın aynısı; ${live} canlı örneğin kodunda zorunlu prop eksik değil; ${marked} bileşen geçtiği gerçek ekranla duruyor, kalanı örnek ekranlarda görünmediğini yazıyor`, problems };
}

/** Bileşen sayfası açılınca, kaydırmadan: canlı örnek ve "ne zaman" görünür. Telefonda ve bilgisayarda. */
async function firstScreen(): Promise<Outcome> {
  const problems: string[] = [];
  const screens = [{ width: 390, height: 844 }, { width: 1280, height: 800 }];
  const items = await documented(problems);
  for (const viewport of screens)
    await each(items, async ({ name }, page) => {
      await page.goto(docs(kebab(name)));
      await page.locator('#ne-zaman').waitFor({ timeout: 30_000 });
      await page.evaluate(() => document.fonts.ready);
      const read = () => page.evaluate(() => {
        const boxOf = (element: Element | null | undefined) => element?.getBoundingClientRect() ?? new DOMRect();
        const live = [...(document.querySelector('#ornek .doc-live')?.children ?? [])].find((child) => child.getClientRects().length > 0) ?? document.querySelector('#ornek iframe');
        const enough = ({ top, bottom, height }: DOMRect, least: number) => height > 0 && Math.min(bottom, innerHeight) - Math.max(top, 0) >= Math.min(height, least) - 1;
        // Ekranın dışında bekleyen örnek (SkipLink) kendi yerinde değil, sahnesinin yerinde aranır.
        const shown = boxOf(live).bottom > 0 ? boxOf(live) : boxOf(document.querySelector('#ornek .doc-live'));
        return { example: enough(shown, 96), when: enough(boxOf(document.querySelector('#ne-zaman')), 160), at: scrollY };
      });
      let seen = await read();
      for (let waited = 0; waited < 15 && !(seen.example && seen.when); waited++) { await page.waitForTimeout(200); seen = await read(); }
      if (!seen.example) problems.push(`${name}, ${viewport.width}×${viewport.height}: canlı örnek ilk ekranda görünmüyor`);
      if (!seen.when) problems.push(`${name}, ${viewport.width}×${viewport.height}: "ne zaman" ilk ekranda görünmüyor`);
    }, { viewport });
  return { summary: `${items.length} bileşen sayfasında canlı örnek ve "ne zaman", ${screens.map(({ width, height }) => `${width}×${height}`).join(' ve ')} ekranda kaydırmadan görünüyor`, problems };
}

type TokenRow = { id: string; layer: string; value: string | Record<string, string>; css?: string };
const tokenRows = () => new Map((JSON.parse(readFileSync(join(root, 'packages/tokens/dist/meta.json'), 'utf8')) as TokenRow[]).map((row) => [row.id, row]));
const valuesOf = ({ value }: TokenRow) => (typeof value === 'string' ? [value] : Object.values(value));

/** "Ölçüler" çizimindeki her etiket bir token'ın adını taşır, yazdığı sayı o token'ın değeridir. Ölçülecek şeyi olmayan bileşen nedenini yazar. */
async function measures(): Promise<Outcome> {
  const problems: string[] = [];
  const tokens = tokenRows();
  let read = 0;
  let explained = 0;
  const items = await documented(problems);
  await each(items, async ({ name }, page) => {
    await page.goto(docs(kebab(name)));
    const section = page.locator('#olculer');
    await section.scrollIntoViewIfNeeded({ timeout: 30_000 });
    await section.locator('.doc-measure__why, .doc-measure__value').first().waitFor({ state: 'attached', timeout: 12_000 }).catch(() => {});
    const found = await section.evaluate((own) => ({ why: own.querySelector('.doc-measure__why')?.textContent, labels: [...own.querySelectorAll('.doc-measure__value')].map((label) => ({ text: label.querySelector('strong')!.textContent, name: label.querySelector('a')!.textContent, token: decodeURIComponent(label.querySelector('a')!.href.split('#')[1] ?? '') })) }));
    if (found.why) return void explained++;
    if (!found.labels.length) return void problems.push(`${name}: ne ölçü var ne de nedeni`);
    for (const { text, name: spoken, token } of found.labels) {
      const row = tokens.get(token);
      const shown = Number(/[\d,]+/.exec(text)?.[0].replace(',', '.'));
      const near = (value: string) => {
        // Yazı stilinde sayı boydur: "Atkinson 700, 18/1.3".
        const own = Number(/([\d.]+)\/[\d.]+$/.exec(value)?.[1] ?? Number.parseFloat(value));
        return Math.abs(own / (spoken.includes('÷ 2') ? 2 : 1) - shown) < 0.8 || (spoken.includes(' + ') && shown > own);
      };
      if (!row) problems.push(`${name}: "${text} · ${spoken}" etiketinin token'ı yok: ${token}`);
      else if (text !== 'Tam yuvarlak' && !valuesOf(row).some(near)) problems.push(`${name}: etiket ${text} yazıyor, ${token} değeri ${valuesOf(row).join(' / ')}`);
      else read++;
    }
  }, { viewport: { width: 1280, height: 900 } });
  return { summary: `${items.length - explained} bileşenin gerçek çizimi ölçüldü: ${read} etiketin sayısı token'ının değeriyle aynı; ölçüsü olmayan ${explained} bileşen nedenini yazıyor`, problems };
}

/** Seçim çerçevesinin çizgisi ve dış halkası örneğin yazısının üstünden geçiyorsa o yazı. */
const crossed = (page: Page) =>
  page.evaluate(() => {
    const ring = document.querySelector('.doc-trace__veil .doc-ring')!;
    const [line, halo] = [parseFloat(getComputedStyle(ring, '::after').borderTopWidth), parseFloat(getComputedStyle(ring).outlineWidth)];
    const box = ring.getBoundingClientRect();
    const range = document.createRange();
    const walker = document.createTreeWalker(ring.closest('.doc-trace__veil')!.parentElement!.querySelector('.doc-live')!, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const { currentNode: text } = walker;
      if (!text.textContent!.trim() || text.parentElement!.closest('.ds-hidden')) continue;
      range.selectNodeContents(text);
      for (const { left, right, top, bottom } of range.getClientRects()) {
        const meets = right > box.left - halo && left < box.right + halo && bottom > box.top - halo && top < box.bottom + halo;
        const inside = left >= box.left + line && right <= box.right - line && top >= box.top + line && bottom <= box.bottom - line;
        if (meets && !inside) return text.textContent!.trim();
      }
    }
    return null;
  });

/** Canlı örnekte seçilen parçanın zinciri görünür, değerler temayla değişir. Tersine de gidilir: token'ın sayfası onu kullanan bileşeni gösterir. */
async function trace(): Promise<Outcome> {
  const problems: string[] = [];
  const tokens = tokenRows();
  const links = new Set<string>();
  let steps = 0;
  await each(['light', 'dark'] as const, async (theme, page) => {
    await page.goto(docs('button', `theme:${theme}`));
    // Yalnızca klavyeyle: anahtar açılır, parçalar ok tuşuyla gezilir.
    const toggle = page.getByRole('switch', { name: 'Token izi' });
    await toggle.focus({ timeout: 30_000 });
    await page.keyboard.press('Space');
    const parts = page.locator('.doc-trace input[type="radio"]');
    await parts.first().waitFor({ timeout: 8000 });
    await parts.first().focus();
    for (let index = 0; index < (await parts.count()); index++) {
      if (index) await page.keyboard.press('ArrowDown');
      const rows = await page.locator('.doc-chains__row').evaluateAll((all) => all.map((row) => ({ value: row.querySelector('.doc-now strong')!.textContent, path: [...row.querySelectorAll('.doc-token-link, .doc-chains__cell:first-child > code')].map((step) => step.textContent), where: row.querySelector('.doc-chains__end strong')!.textContent })));
      if (!rows.length) problems.push(`${theme}: ${index + 1}. parçanın token'ı yok`);
      const over = await crossed(page);
      if (over) problems.push(`${theme}: ${index + 1}. parçanın çerçevesi "${over}" yazısının üstünden geçiyor`);
      for (const { value, path, where } of rows) {
        const row = tokens.get(path.at(-1) ?? '');
        steps++;
        if (!row || !where) problems.push(`${theme}: "${path.join(' → ')}" zinciri bir token'a varmıyor`);
        else if (typeof row.value === 'object' && theme in row.value ? row.value[theme] !== value : !valuesOf(row).includes(value)) problems.push(`${theme}: ${row.id} için ${value} yazıyor, değeri ${valuesOf(row).join(' / ')}`);
        if (row?.id.startsWith('button.')) links.add(row.id);
      }
    }
  }, { viewport: { width: 1280, height: 900 } });
  await each([...links].slice(0, 12), async (id, page) => {
    await page.goto(`${docs('temel-tokenlar')}#${id}`);
    const detail = page.locator('.doc-token-detail');
    await detail.waitFor({ timeout: 30_000 });
    const shown = await detail.evaluate((own) => ({ name: own.querySelector('h3')!.textContent, users: [...own.querySelectorAll<HTMLAnchorElement>('.doc-token-detail__routes a')].map((link) => link.href) }));
    if (shown.name.replace(/\u200b/g, '') !== id) problems.push(`#${id} bağlantısı ${shown.name} token'ını açtı`);
    if (!shown.users.some((href) => href.endsWith('/docs/button--belge'))) problems.push(`${id}: onu kullanan Button listede yok`);
  }, { viewport: { width: 1280, height: 900 } });
  return { summary: `Button'ın parçaları klavyeyle gezildi: açık ve koyuda ${steps} zincirin değeri doğru; ${Math.min(links.size, 12)} token'ın sayfasında Button kullananlar arasında`, problems };
}

/** Haritada seçilen parçanın bağları koddakiyle aynıdır; fareyle, klavyeyle ve bağlantıyla seçilir. 390 px'te liste aynı adları verir. */
async function atlas(): Promise<Outcome> {
  const problems: string[] = [];
  const graph = Graph.whole(await readLinks(process.env.DS_BRAND), [...tokenRows().values()] as unknown as Parameters<typeof Graph.whole>[1]);
  const chosen = ['Button', 'internal/field', 'semantic:fill', 'screen/Question', 'ref:brand', 'FeedbackBar'].map((id) => graph.get(id)!);
  const wanted = ({ id }: { id: string }) => [...graph.uses(id), ...graph.users(id)].map(({ name }) => name).sort().join();
  await each([1280, 390], async (width, page) => {
    await page.setViewportSize({ width, height: 900 });
    for (const node of chosen) {
      await page.goto('about:blank');
      await page.goto(`${docs('temel-harita')}#${node.id}`);
      await page.locator('.doc-map__name').waitFor({ timeout: 30_000 });
      const lit = await page.locator(width === 1280 ? '.doc-map [data-lit]' : '.doc-map__sides [data-lit]').evaluateAll((all) => all.map((one) => one.textContent).sort().join());
      if (lit !== wanted(node)) problems.push(`${width} px, ${node.id}: yanan adlar koddaki bağlarla aynı değil`);
      const link = await page.locator('.doc-map__name a').getAttribute('href', { timeout: 1000 }).catch(() => null);
      if ((link ?? undefined) !== node.url) problems.push(`${width} px, ${node.id}: adı ${link}, sayfası ${node.url}`);
    }
    if (width === 390) return;
    await page.locator('.doc-map [aria-pressed="true"]').focus();
    await page.keyboard.press('ArrowRight');
    const next = await page.evaluate(() => (document.activeElement as HTMLElement).dataset.node);
    await page.keyboard.press('Enter');
    const picked = await page.locator('.doc-map [aria-pressed="true"]').getAttribute('data-node');
    if (!next || picked !== next || next === chosen.at(-1)!.id) problems.push(`Ok ve Enter sıradaki parçayı seçmedi: ${picked}`);
    if ((await page.locator('.doc-map [tabindex="0"]').count()) !== 1) problems.push('Harita klavyede tek durak değil');
  });
  // Storybook'un kendi penceresinde adresin sonu dıştadır ve geç yazılır. Kart yine dokunulan adı gösterir, bir öncekini değil.
  await each([
    { id: 'temel-harita', card: '.doc-map__name', item: (name: string) => `.doc-map [data-node="${name}"]`, wanted: ['Stamp', 'AudioButton', 'Celebration'] },
    { id: 'temel-tokenlar', card: '.doc-token-detail__name', item: (name: string) => `.doc-tokens button:has-text("${name}")`, wanted: ['fill.accent.default', 'fill.danger.default', 'fill.correct.default'] },
  ], async ({ id, card, item, wanted }, page) => {
    await page.goto(`${at('storybook')}/?path=/docs/${id}--belge`);
    const frame = (await (await page.waitForSelector('#storybook-preview-iframe', { timeout: 30_000 })).contentFrame())!;
    await frame.locator(card).waitFor({ timeout: 30_000 });
    for (const name of wanted) {
      await frame.locator(item(name)).first().click();
      const read = () => frame.locator(card).evaluate((own) => own.textContent!.replace(/\u200b/g, '').trim());
      for (let waited = 0; waited < 10 && (await read()) !== name; waited++) await page.waitForTimeout(100);
      if ((await read()) !== name) problems.push(`Storybook penceresinde ${name} seçildi, kart ${await read()} gösteriyor`);
    }
  }, { viewport: { width: 1280, height: 900 } });
  return { summary: `Haritadaki ${graph.nodes.length} addan ${chosen.length} tanesinin bağları koddakiyle aynı, 1280 px'te çizimde ve 390 px'te listede; ok tuşu ve Enter ile seçiliyor. Storybook'un penceresinde haritanın ve token gezgininin kartı dokunulan adı gösteriyor`, problems };
}

/** "Parçaları" çiziminde listedeki her parçanın numarası vardır; numaralar birbirine binmez ve çizimin dışına taşmaz. */
async function parts(): Promise<Outcome> {
  const problems: string[] = [];
  let numbers = 0;
  const items = await documented(problems);
  for (const width of [1280, 390])
    await each(items, async ({ name, web }, page) => {
      await page.goto(docs(kebab(name)));
      await page.locator('#parcalar').scrollIntoViewIfNeeded({ timeout: 30_000 });
      const read = () => page.evaluate(() => {
        const stage = document.querySelector('.doc-anatomy__stage')!.getBoundingClientRect();
        const dots = [...document.querySelectorAll('.doc-anatomy__stage .doc-anatomy__number')].map((dot) => { const box = dot.getBoundingClientRect(); return { n: dot.textContent, x: box.x + box.width / 2, y: box.y + box.height / 2, r: box.width / 2 }; });
        const wrong = dots.flatMap((a, i) => [
          ...dots.slice(i + 1).filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r).map((b) => `${a.n} ile ${b.n} üst üste`),
          ...(a.x - a.r < stage.left - 1 || a.x + a.r > stage.right + 1 || a.y - a.r < stage.top - 1 || a.y + a.r > stage.bottom + 1 ? [`${a.n} çizimin dışında`] : []),
        ]);
        return { listed: document.querySelectorAll('.doc-anatomy__item').length, drawn: dots.length, wrong };
      });
      let found = await read();
      // Çizim ve şehir sahnesi sonradan iner, telefon çerçevesi ayrı bir sayfadır.
      for (let waited = 0; waited < (web ? 25 : 50) && (found.drawn < found.listed || !found.listed || found.wrong.length); waited++) { await page.waitForTimeout(200); found = await read(); }
      numbers += found.drawn;
      if (!found.listed || found.drawn < found.listed) problems.push(`${name}, ${width} px: ${found.listed} parçanın ${found.drawn} tanesi çizimde`);
      if (found.wrong.length) problems.push(`${name}, ${width} px: numara ${found.wrong.join(', ')}`);
    }, { viewport: { width, height: 1000 } });
  return { summary: `"Parçaları" çiziminde listedeki her parçanın numarası var, 1280 ve 390 px'te (${numbers} numara)`, problems };
}

/** Belgesinde en çok beş öğe yazanlar. Bunlarda 99 öğe zaten kural dışıdır. */
const few = ['navigation-bar', 'stepper'];
/** Uzun Türkçe etiket, bölünmez uzun kelime, boş veri ve 99 öğe: 320 px'te hiçbir bileşen taşmaz ya da çökmez. */
async function stress(): Promise<Outcome> {
  const problems: string[] = [];
  let tried = 0;
  const lists = { storybook: await listed('storybook'), native: await listed('native') };
  const jobs = (['storybook', 'native'] as const).flatMap((platform) => components.flatMap(({ name }) => ['default', 'overview'].map((end) => `${kebab(name)}--${end}`).filter((id) => lists[platform].includes(id)).slice(0, 1).map((id) => ({ platform, id }))));
  await each(jobs, async ({ platform, id }, page) => {
    const errors: string[] = [];
    const note = (error: Error) => errors.push(error.message.split('\n')[0]!);
    page.on('pageerror', note);
    for (const kind of ['uzun cümle', 'uzun kelime', 'boş veri', '99 öğe'] as const) {
      if (kind === '99 öğe' && few.some((name) => id.startsWith(`${name}--`))) continue;
      errors.length = 0;
      await open(page, story(platform, id, 'locale:tr;motion:reduce'));
      const changed = await page.evaluate(async ([storyId, what]) => {
        type Store = { storyStore?: unknown; storyStoreValue: { loadStory(asked: { storyId: string }): Promise<{ initialArgs: Record<string, unknown> }> } };
        const { __STORYBOOK_PREVIEW__: preview, __STORYBOOK_ADDONS_CHANNEL__: channel } = window as unknown as { __STORYBOOK_PREVIEW__: Store; __STORYBOOK_ADDONS_CHANNEL__: { emit(name: string, data: unknown): void } };
        const { initialArgs } = await preview.storyStoreValue.loadStory({ storyId });
        const texts = /^(label|title|children|description|message|placeholder|name|text|summary|caption|term|activity|result|hint|note|question|header|time|\w+Label)$/;
        const plain = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype && !('$$typeof' in value);
        const next = (key: string, value: unknown): unknown => {
          if (typeof value === 'string' && texts.test(key)) return what === 'uzun cümle' ? 'Kulaklığını takıp cümleyi sonuna kadar dinledikten sonra söylediklerini karşılaştırabilirsin' : what === 'uzun kelime' ? 'Karşılaştıramayabileceklerimizdenmişsinizcesine' : value;
          if (Array.isArray(value) && value.length && value.every(plain)) {
            if (what === 'boş veri') return [];
            if (what === '99 öğe') return Array.from({ length: 99 }, (_, i) => { const item = value[i % value.length] as Record<string, unknown>; return { ...item, ...Object.fromEntries(['id', 'value'].filter((name) => typeof item[name] === 'string').map((name) => [name, i < value.length ? item[name] : `${String(item[name])}-${i}`])) }; });
            return value.map((item) => next('', item));
          }
          return plain(value) ? Object.fromEntries(Object.entries(value).map(([name, own]) => [name, next(name, own)])) : value;
        };
        const updatedArgs = Object.fromEntries(Object.entries(initialArgs).map(([key, value]) => [key, next(key, value)] as const).filter(([key, value]) => JSON.stringify(value) !== JSON.stringify(initialArgs[key])));
        if (!Object.keys(updatedArgs).length) return false;
        channel.emit('updateStoryArgs', { storyId, updatedArgs });
        return true;
      }, [id, kind] as const);
      if (!changed) continue;
      tried++;
      await page.waitForTimeout(450);
      const found = await page.evaluate(() => ({
        extra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        crashed: document.body.classList.contains('sb-show-errordisplay') ? document.querySelector('#error-message')?.textContent?.split('\n')[0] ?? 'hata ekranı' : '',
        widest: [...document.querySelectorAll('#storybook-root *')].filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1 && el.checkVisibility()).slice(0, 2).map((el) => `${el.tagName.toLowerCase()}.${(el.getAttribute('class') ?? '').split(' ')[0]}`),
      }));
      if (found.crashed || errors.length) problems.push(`${id}, ${names[platform]}, ${kind}: ${found.crashed || errors[0]}`);
      if (found.extra > 0) problems.push(`${id}, ${names[platform]}, ${kind}: yana ${found.extra} px taşma (${found.widest.join(', ')})`);
    }
    page.off('pageerror', note);
  }, { viewport: { width: 320, height: 800 } });
  return { summary: `Uzun Türkçe cümle, bölünmeyen 47 harflik kelime, boş veri ve 99 öğe: 320 px'te iki platformda ${tried} denemede taşma ve çökme yok`, problems };
}

const leeward = 'Accordion Alert Avatar AvatarGroup Badge Banner Breadcrumbs Button Calendar Card Checkbox CheckboxGroup Chip Combobox DatePicker Dialog Divider DropdownMenu EmptyState Fieldset FileUpload Heading Icon IconButton Image Indicator Link ListItem NavigationBar NumberInput PageHeader Pagination Popover ProgressBar RadioGroup SearchField SegmentedControl Select Sheet Skeleton SkipLink Slider Spinner Stack Stepper Switch Table Tabs Text TextField Textarea Toast Tooltip'.split(' ');
/** Leeward'ın bütün genel bileşenleri vardır ve her bileşen iki kitaplıktan da alınır. */
async function coverage(): Promise<Outcome> {
  const problems: string[] = [];
  const exported = (library: string) => readFileSync(join(root, `packages/${library}/src/index.ts`), 'utf8');
  const [web, native] = [exported('react'), exported('react-native')];
  for (const name of leeward) if (!components.some((component) => component.name === name)) problems.push(`Leeward'daki ${name} yok`);
  for (const { name, ...on } of components) {
    if (on.web && !new RegExp(`/${name}\\.tsx'`).test(web)) problems.push(`${name} @ds/react içinde yok`);
    if (on.native && !new RegExp(`/${name}\\.tsx'`).test(native)) problems.push(`${name} @ds/react-native içinde yok`);
  }
  return { summary: `Leeward'ın ${leeward.length} genel bileşeninin hepsi var. ${components.length} bileşenin ${components.filter((c) => c.web).length} tanesi web'de, ${components.filter((c) => c.native).length} tanesi React Native'de`, problems };
}

/** Araç çubuğundaki her ayar belge sayfasına ve örneklere ulaşır. */
async function toolbar(): Promise<Outcome> {
  const problems: string[] = [];
  const checks: [string, (page: Page) => Promise<boolean>][] = [
    ['theme:dark', (p) => p.locator('.doc-live').first().evaluate((el) => el.closest('[data-theme]')!.getAttribute('data-theme') === 'dark')],
    ['audience:adult', async (p) => (await p.locator('.doc-stage .ds-button').first().boundingBox())!.height === 48],
    ['contrast:high', (p) => p.locator('.doc-live').first().evaluate((el) => el.closest('[data-contrast]')!.getAttribute('data-contrast') === 'high')],
    ['sight:deuteranopia', (p) => p.evaluate(() => document.documentElement.dataset.vision === 'deuteranopia')],
    ['motion:reduce', (p) => p.locator('.doc-live').first().evaluate((el) => !!el.closest('[data-motion=reduce]'))],
    ['text:200', async (p) => (await p.locator('.doc-stage .ds-button__label').first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize))) >= 40],
    ['locale:tr', (p) => p.locator('.doc-live').first().evaluate((el) => el.getAttribute('lang') === 'tr')],
    ['sound:on', (p) => p.evaluate(() => document.documentElement.dataset.sound === 'on')],
    ['platform:native', (p) => p.locator('.doc-stage iframe').first().waitFor({ timeout: 8000 }).then(() => true)],
  ];
  await each(checks, async ([globals, check], page) => {
    await page.goto(docs('button', globals));
    await page.locator('#kod').waitFor({ timeout: 30_000 });
    await page.waitForTimeout(2500);
    if (!(await check(page).catch(() => false))) problems.push(`"${globals}" belge sayfasına ulaşmadı`);
  });
  return { summary: `Araç çubuğunun ${checks.length} ayarı da belge sayfasında geçerli: tema, kitle, kontrast, renk görüşü, hareket, yazı boyu, dil, platform`, problems };
}

/** Görüntüsü vurmayan anlar: menü yalnızca telefondadır, kelime kendi sesiyle çalar, imza videonun sonundadır. */
const unseen: readonly MomentName[] = ['hold', 'listen', 'signature', 'signature-short'];
/**
 * Stüdyoda her an gerçek bileşeniyle oynar; görüntüsü, sesi ve titreşimi üç cihazda da aynı anda vurur. Boş şerit nedenini yazar.
 * Vuruşlar sahnenin kendi saatiyle ölçülür: makine yoğunken de sonuç aynıdır.
 */
async function studio(): Promise<Outcome> {
  const problems: string[] = [];
  const near = 25;
  const sounds = new Set((JSON.parse(readFileSync(join(root, 'packages/player/generated/manifest.json'), 'utf8')) as { sounds: { name: string }[] }).sounds.map(({ name }) => name));
  let widest = 0;
  let played = 0;
  // Son tur azaltılmış hareketledir: son hâl yerinde belirir, karakter oynamaz, vuruşlar karşılaştırılmaz.
  const rounds = [{ width: 1280, still: false }, { width: 390, still: false }, { width: 1280, still: true }];
  const jobs = rounds.flatMap((round) => [0, 1].map((half) => ({ ...round, own: momentNames.filter((_, index) => index % 2 === half) })));
  await each(jobs, async ({ width, still, own }, page) => {
    const wide = width === 1280 && !still;
    const say = (moment: string, text: string) => problems.push(`${moment}, ${width} px${still ? ', hareket azaltılmış' : ''}: ${text}`);
    // Sekme önceki turdan kalmış olabilir.
    page.removeAllListeners();
    await page.goto('about:blank');
    await page.emulateMedia({ reducedMotion: still ? 'reduce' : 'no-preference' });
    let current: string = own[0]!;
    const note = (text: string) => say(current, `konsolda hata: ${text.split('\n')[0]!.slice(0, 200)}`);
    page.on('pageerror', (error) => note(error.message));
    page.on('console', (message) => message.type() === 'error' && note(message.text()));
    const heard = () => page.evaluate(() => (window as unknown as { heard: number }).heard);
    const reached = (moment: string, phase: string) => page.locator(`.doc-studio[data-moment="${moment}"][data-phase="${phase}"]`).waitFor({ timeout: 30_000 }).then(() => true, () => false);
    const button = (name: string) => page.getByRole('button', { name, exact: true });
    await page.setViewportSize({ width, height: 900 });
    for (const moment of own) {
      current = moment;
      // Aynı sayfada yalnızca adresin sonu değişir: paylaşılan bağlantı da böyle açılır.
      await page.goto(`${docs('temel-ses')}#studyo=${moment}`);
      if (!(await reached(moment, 'ready'))) {
        say(moment, `ölçülemedi: ${await page.locator('.doc-studio').getAttribute('data-phase', { timeout: 1000 }).catch(() => 'stüdyo yok')}`);
        continue;
      }
      const { empty, drawn, spill } = await page.evaluate(() => {
        const lanes = [...document.querySelectorAll('.doc-studio__marks')];
        const has = [document.querySelector('.doc-studio__motion'), document.querySelector('.doc-studio__wave'), lanes[2]!.querySelector('.doc-studio__mark')].map(Boolean);
        return {
          empty: ['görüntü', 'ses', 'titreşim'].filter((_, index) => !has[index] && !lanes[index]!.querySelector('.doc-studio__none')?.textContent),
          drawn: { strike: lanes[0]!.querySelector('.doc-studio__mark') !== null, wave: has[1]! },
          spill: document.documentElement.scrollWidth - innerWidth,
        };
      });
      if (empty.length) say(moment, `${empty.join(', ')} şeridi boş, nedeni yazmıyor`);
      if (spill > 0) say(moment, `sayfa ${spill} px taşıyor`);
      if (!still && !drawn.strike && !unseen.includes(moment)) say(moment, 'görüntünün vuruşu bulunamadı');
      if (!still && drawn.wave !== sounds.has(moment)) say(moment, drawn.wave ? 'sesi yok ama dalgası çizili' : 'dalgası çizilmedi');
      for (const device of ['Android', 'Tarayıcı', 'iPhone']) {
        await page.locator('.doc-studio__device label', { hasText: device }).click();
        const gap = Number((await page.locator('.doc-studio__verdict').getAttribute('data-gap')) ?? 0);
        widest = Math.max(widest, gap);
        if (gap > near) say(moment, `${device}: vuruşlar arasında ${gap} ms var, sınır ${near}`);
      }
      if (!wide) continue;
      const before = await heard();
      if (moment === own[0] && before) say(moment, 'dokunmadan ses çaldı');
      await button('Oynat').click();
      if (!(await reached(moment, 'play')) || !(await reached(moment, 'ready'))) say(moment, 'oynamadı');
      else if ((await heard()) > before !== sounds.has(moment)) say(moment, sounds.has(moment) ? 'oynarken sesi çalmadı' : 'sesi yok ama ses çaldı');
      else played++;
    }
    if (!wide) return;
    const last = own.at(-1)!;
    const silent = await heard();
    await button('Yavaş oynat').click();
    await reached(last, 'slow');
    await page.locator('.doc-studio [data-going]').waitFor({ timeout: 10_000 }).catch(() => say(last, 'yavaşta çizgi yürümedi'));
    await button('Durdur').click();
    if (!(await reached(last, 'ready'))) say(last, '"Durdur" durdurmadı');
    if ((await heard()) !== silent) say(last, 'yavaşta ses çaldı');
    const order = await page.locator('.doc-studio [role=option]').evaluateAll((all) => all.map((one) => (one as HTMLElement).dataset.moment!));
    if ([...order].sort().join() !== [...momentNames].sort().join()) problems.push(`Listede ${order.length} an var, sistemde ${momentNames.length}`);
    await page.locator('.doc-studio [aria-selected=true]').focus();
    await page.keyboard.press('ArrowDown');
    const next = order[(order.indexOf(last) + 1) % order.length]!;
    if (!(await reached(next, 'ready')) || !page.url().endsWith(`#studyo=${next}`)) say(last, `ok tuşu sıradaki anı (${next}) seçmedi`);
    await page.keyboard.press('Space');
    if (!(await reached(next, 'play'))) say(next, 'Boşluk oynatmadı');
    const isReady = await page.evaluate(async (moment) => {
      document.querySelector<HTMLElement>(`.doc-studio [role=option][data-moment="${moment}"]`)!.click();
      await new Promise(requestAnimationFrame);
      const { dataset } = document.querySelector<HTMLElement>('.doc-studio')!;
      return dataset.moment === moment && dataset.phase === 'ready' && document.querySelector('.doc-studio__verdict') !== null;
    }, own[0]!);
    if (!isReady) say(own[0]!, 'bir kez ölçüldü, yeniden seçilince yine bekletiyor');
  }, {}, (context) => context.addInitScript(() => {
    const { prototype } = AudioBufferSourceNode;
    const { start } = prototype;
    const count = window as unknown as { heard: number };
    count.heard = 0;
    prototype.start = function (...args) {
      count.heard += 1;
      return start.apply(this, args);
    };
  }));
  // Döngünün çizimi her açılışta başka bir anda iner; sesi yine adımın üstüne düşer.
  await each([1, 2, 3, 4, 5, 6], async (turn, page) => {
    await page.goto('about:blank');
    await page.goto(`${docs('temel-ses')}#studyo=character-walk`);
    await page.locator('.doc-studio[data-moment="character-walk"][data-phase="ready"]').waitFor({ timeout: 30_000 });
    const gap = Number(await page.locator('.doc-studio__verdict').getAttribute('data-gap'));
    widest = Math.max(widest, gap);
    if (gap > near) problems.push(`character-walk, ${turn}. açılış: vuruşlar arasında ${gap} ms var, sınır ${near}`);
  }, { viewport: { width: 1280, height: 900 } });
  return { summary: `${played} an stüdyoda kendi bileşeniyle oynadı. Görüntü, ses ve titreşim iPhone, Android ve tarayıcıda en çok ${widest} ms arayla vuruyor, sınır ${near}. Ok tuşu, Boşluk, yavaş oynatma ve durdurma çalışıyor, ölçülmüş an yeniden seçilince hazır; 390 px'te taşma yok. Hareket azaltılınca da her şerit dolu ya da nedeni yazılı`, problems };
}

/** "Markalar" sayfası: örnek ekranların hepsi bütün markalarda, iki platformda, açıkta ve koyuda. Her çerçeve kendi markasının ekranını gerçekten çizer. */
async function brandsTogether(): Promise<Outcome> {
  const problems: string[] = [];
  const brands = brandIds();
  const seen = { screens: 0, frames: 0 };
  const views = (['Web', 'Native'] as const).flatMap((platform) => (['Açık', 'Koyu'] as const).map((theme) => ({ platform, theme, width: 1280 })));
  await each([...views, { platform: 'Web' as const, theme: 'Koyu' as const, width: 390 }], async ({ platform, theme, width }, page) => {
    const say = (what: string) => problems.push(`${width} px, ${platform}, ${theme}: ${what}`);
    const failed = (error: Error) => say(error.message.split('\n')[0]!);
    page.on('pageerror', failed);
    await page.setViewportSize({ width, height: 900 });
    await page.goto('about:blank');
    await page.goto(docs('temel-markalar'));
    const stage = page.locator('.doc-stage', { has: page.locator('.doc-brands') });
    await stage.locator('iframe').first().waitFor({ timeout: 30_000 });
    for (const choice of [platform, theme]) await stage.locator('label', { hasText: choice }).click();
    const pick = stage.getByRole('button', { name: /Ekran/ }).or(stage.getByRole('combobox', { name: /Ekran/ })).first();
    await pick.click();
    const screens = await page.getByRole('option').allTextContents();
    seen.screens = Math.max(seen.screens, screens.length);
    await page.keyboard.press('Escape');
    // Telefonda sayfanın kendisi denenir: bir ekran yeter, üç marka parmakla kaydırılarak gelir.
    for (const screen of width === 390 ? screens.slice(0, 1) : screens) {
      await pick.click();
      await page.getByRole('option', { name: screen, exact: true }).click();
      const looks = new Map<string, string>();
      for (const id of brands) {
        const one = stage.locator(`[data-brand="${id}"]`);
        await one.scrollIntoViewIfNeeded();
        const frame = await (await one.locator('iframe').elementHandle())!.contentFrame();
        const drawn = await frame!
          .waitForFunction(() => {
            const root = document.querySelector('#storybook-root');
            if (!root?.childElementCount || !document.body.classList.contains('sb-show-main') || !root.textContent?.trim()) return null;
            const shown = [...root.querySelectorAll<HTMLElement>('*')].map((element) => getComputedStyle(element));
            return { fonts: [...new Set(shown.map(({ fontFamily }) => fontFamily.split(',')[0]))].sort().join(), fills: [...new Set(shown.map(({ backgroundColor }) => backgroundColor))].sort().join() };
          }, null, { timeout: 20_000 })
          .then((handle) => handle.jsonValue(), () => null);
        if (!drawn) say(`${screen}: ${id} çizilmedi`);
        else looks.set(id, `${drawn.fonts} ${drawn.fills}`);
        seen.frames++;
      }
      if (new Set(looks.values()).size !== looks.size) say(`${screen}: iki marka aynı yazıyla ve aynı renklerle çizildi`);
    }
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) say(`sayfa ${over} px yana taşıyor`);
    page.off('pageerror', failed);
  });
  return { summary: `${seen.screens} örnek ekran ${brands.length} markada yan yana çizildi: web ve native, açık ve koyu, ${seen.frames} canlı çerçeve. Her markanın yazısı ve rengi kendisinin`, problems };
}

/** Dev izin durduğu tek ekran: uygulamanın kapağı, o da geniş ekranda. Telefonda parmakları kesilir, pati diye okunmaz. */
const cover = 'ekranlar-karsilama--default';
/** Patinin iş gördüğü yerler (karar 0019). */
const emblemJobs = {
  'dört beceri': '.ds-skill-progress',
  'iki şehir arasındaki yol': '.ds-journey-map__road',
  'çocuğun bulunduğu yer': '.ds-lesson-progress__walker',
  'bulunan nesnenin izi': '.ds-hidden-object__trace',
  'damganın sapı': '.ds-stamp-press',
  bekleme: '.ds-spinner, .ds-loading-state',
  geçiş: '.ds-screen-transition__steps, .ds-app-opening__stage',
  'adı yazılmamış çocuk': '.ds-avatar',
  'boş durum': '.ds-empty-state',
};
/** Pati imzadır, duvar kâğıdı değildir: dev iz yalnızca geniş ekranın kapağında durur, örnek ekranda patinin tek işi olur, yetişkin ekranında hiç pati yoktur. */
async function emblems(): Promise<Outcome> {
  const problems: string[] = [];
  const { entries } = (await (await patientFetch(`${base}/storybook/index.json`)).json()) as { entries: Record<string, { id: string; importPath: string }> };
  const adults = new Set(Object.values(entries).filter(({ id, importPath }) => id.startsWith('ekranlar-') && importPath.endsWith('.stories.tsx') && readFileSync(join(root, 'apps/docs', importPath), 'utf8').includes("audience: 'adult'")).map(({ id }) => id.split('--')[0]!));
  const jobs = (await Promise.all((['storybook', 'native'] as const).map(async (platform) => (await listed(platform)).filter((id) => id.startsWith('ekranlar-')).map((id) => ({ platform, id }))))).flat();
  const here = new WeakMap<Page, Platform>();
  let seen = 0;
  await each(jobs, async ({ platform, id }, page) => {
    const adult = adults.has(id.split('--')[0]!);
    if (here.get(page) === platform) {
      const failed = await showStory(page, { id, globals: { theme: 'light', motion: 'reduce' } });
      if (failed) return void problems.push(`${names[platform]} ${id}: ${failed}`);
    } else {
      await open(page, story(platform, id, 'theme:light;motion:reduce'));
      here.set(page, platform);
    }
    for (const [width, height] of [[390, 844], [1280, 900]] as const) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(150);
      const look = () => page.evaluate(({ shapes, jobs }) => {
        const drawn = new Set([...document.querySelectorAll('#storybook-root path')].filter((path) => shapes.includes(path.getAttribute('d')!)).map((path) => path.closest('svg')!));
        return [...drawn]
          .filter((mark) => mark.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
          .map((mark) => ({ job: Object.entries(jobs).find(([, place]) => mark.closest(place))?.[0], giant: mark.getBoundingClientRect().width >= 160 && !mark.closest('[role="img"], [role="progressbar"], button') }));
      }, { shapes: [emblemShape.base!, EmblemIcon.paths.at(-1)!.d], jobs: emblemJobs });
      const isCover = id === cover && width >= 840;
      const hasGiant = () => marks.some(({ giant, job }) => giant && !job);
      let marks = await look();
      // Pencere daralınca native ekran yeniden çizilir: yüklü makinede bu, verilen süreden uzun sürebilir.
      for (let tries = 0; tries < 10 && hasGiant() !== isCover; tries++) { await page.waitForTimeout(250); marks = await look(); }
      seen++;
      const at = `${names[platform]} ${id}, ${width} px`;
      if (hasGiant() !== isCover) problems.push(`${at}: ${isCover ? 'kapakta dev iz yok' : 'zeminde dev iz var, o yalnızca geniş ekranın kapağındadır'}`);
      if (adult && marks.length) problems.push(`${at}: yetişkin ekranında ${marks.length} pati var`);
      if (platform !== 'storybook') continue;
      const work = new Set(marks.filter(({ giant }) => !giant).map(({ job }) => job ?? 'işi belli olmayan bir yer'));
      if (work.size > 1 || work.has('işi belli olmayan bir yer')) problems.push(`${at}: patinin tek işi olmalı, burada ${[...work].join(' ve ')}`);
    }
  }, { viewport: { width: 390, height: 844 } });
  return { summary: `${jobs.length} ekran hâli telefonda ve bilgisayarda (${seen} görünüm, iki platform): dev iz yalnızca geniş ekranın kapağında, patinin ekranda tek işi var, yetişkin ekranında pati yok`, problems };
}

/** Ekran sayfalarında parçalar numaralanır: numaralar üst üste binmez, dokunuşu engellemez, adları bileşenin sayfasına gider. Kapalıyken sayfada izi yoktur. */
async function numbered(): Promise<Outcome> {
  const problems: string[] = [];
  const { entries } = (await (await patientFetch(`${base}/storybook/index.json`)).json()) as { entries: Record<string, { id: string; type: string }> };
  const screens = Object.values(entries).flatMap(({ id, type }) => (type === 'docs' && id.startsWith('ekranlar-') ? [id.replace(/--.*/, '')] : []));
  const seen = { marks: 0, scenes: 0 };
  await each([1280, 390].flatMap((width) => screens.map((id) => ({ id, width }))), async ({ id, width }, page) => {
    const say = (what: string) => problems.push(`${id}, ${width} px: ${what}`);
    // Sekme önceki sayfadan kalmış olabilir.
    page.removeAllListeners();
    await page.goto('about:blank');
    const asked: string[] = [];
    page.on('pageerror', (error) => say(error.message.split('\n')[0]!));
    page.on('request', (request) => /screen-parts/.test(request.url()) && asked.push(request.url()));
    await page.setViewportSize({ width, height: 900 });
    await page.goto(docs(id));
    const toggle = page.getByRole('switch', { name: 'Parçaları göster' });
    await toggle.waitFor({ timeout: 30_000 });
    const frames = page.locator('.doc-device__screen > iframe');
    for (const frame of await frames.all()) {
      await frame.scrollIntoViewIfNeeded();
      await frame.contentFrame().locator('#storybook-root > *').first().waitFor({ timeout: 30_000 });
    }
    if (asked.length || (await page.locator('.doc-parts').count())) say('anahtar kapalıyken numaraların kodu inmiş');
    await toggle.focus();
    await page.keyboard.press('Space');
    const lists = page.locator('.doc-parts__names');
    const names = (index = 0) => lists.nth(index).locator('a').allTextContents();
    for (let index = 0; index < (await frames.count()); index++) await lists.nth(index).waitFor({ timeout: 10_000 });
    // Belirme bitince ölçülür.
    await page.waitForTimeout(1200);
    const scenes = await page.locator('.doc-device').evaluateAll((all) =>
      all.map((scene) => {
        const boxes = (selector: string) => [...scene.querySelectorAll(selector)].map((el) => el.getBoundingClientRect());
        const pairs = (rows: DOMRect[]) => rows.flatMap((a, index) => rows.slice(index + 1).map((b) => [a, b] as const));
        const numbers = boxes('.doc-parts__number');
        return {
          links: [...scene.querySelectorAll<HTMLAnchorElement>('ol.doc-parts__names > li > a')].map((link) => ({ name: link.textContent, to: link.href })),
          numbers: numbers.length,
          silent: [...scene.querySelectorAll('.doc-anatomy__number')].every((el) => el.getAttribute('aria-hidden') === 'true'),
          near: pairs(numbers).some(([a, b]) => Math.hypot(a.x - b.x, a.y - b.y) < a.width),
          stacked: pairs(boxes('.doc-parts__names > li')).some(([a, b]) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1),
          blocking: numbers.some(({ x, y, width: size }) => document.elementFromPoint(x + size / 2, y + size / 2)?.closest('.doc-parts__number')),
        };
      }),
    );
    for (const { links, numbers, silent, near, stacked, blocking } of scenes) {
      seen.scenes++;
      seen.marks += numbers;
      if (links.length < 2 || links.length > 8 || new Set(links.map(({ name }) => name)).size !== links.length) say(`numara alan parçalar: ${links.map(({ name }) => name).join(', ') || 'yok'}`);
      if (numbers !== links.length) say(`${numbers} numara, ${links.length} ad var`);
      for (const { name, to } of links) if (!components.some((component) => component.name === name) || !to.endsWith(`/docs/${kebab(name)}--belge`)) say(`${name} kendi sayfasına gitmiyor: ${to}`);
      if (!silent) say('numara ekran okuyucuya da okunuyor');
      if (near) say('iki numara üst üste');
      if (stacked) say('iki ad üst üste');
      if (blocking) say('numara dokunuşu engelliyor');
    }
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 0) say(`sayfa ${over} px yana taşıyor`);

    if (id !== 'ekranlar-soru') return;
    // Cevap gelince çubuğun da numarası olur, öbürleri yerinde kalır.
    const before = await names();
    await frames.first().contentFrame().getByText('A school trip', { exact: true }).click();
    await lists.first().locator('a', { hasText: 'FeedbackBar' }).waitFor({ timeout: 8000 }).catch(() => say('cevap verildi, FeedbackBar numara almadı'));
    const later = await names();
    if (before.some((name) => !later.includes(name))) say(`cevaptan önce ${before.join(', ')}; sonra ${later.join(', ')}`);
    await page.locator('.doc-stage label', { hasText: 'Native' }).first().click();
    await toggle.waitFor({ state: 'detached', timeout: 8000 }).catch(() => say('native önizlemede anahtar duruyor'));
  });
  return { summary: `${screens.length} ekranın parçaları klavyeyle açıldı, 1280 ve 390 px'te ${seen.scenes} sahnede ${seen.marks} numara: hiçbiri öbürünün üstünde değil, adların hepsi bileşenin sayfasına gidiyor. Cevap gelince FeedbackBar da numara aldı; kapalıyken kodu inmiyor`, problems };
}

/** Ses sayfasında her sesin dalgası vardır: okunan süre ve vuruşlar sesin kendisiyle aynıdır, çalarken üstünde imleç yürür. */
async function waves(): Promise<Outcome> {
  const problems: string[] = [];
  const { sounds } = JSON.parse(readFileSync(join(root, 'packages/player/generated/manifest.json'), 'utf8')) as { sounds: { name: string; audible: number; from?: number; beats?: number[] }[] };
  const longest = sounds.reduce((a, b) => (b.audible > a.audible ? b : a)).name;
  await each([{ width: 1280, still: false }, { width: 390, still: false }, { width: 1280, still: true }], async ({ width, still }, page) => {
    const say = (what: string) => problems.push(`${width} px${still ? ', hareket azaltılmış' : ''}: ${what}`);
    page.removeAllListeners();
    page.on('pageerror', (error) => say(error.message.split('\n')[0]!));
    await page.emulateMedia({ reducedMotion: still ? 'reduce' : 'no-preference' });
    await page.setViewportSize({ width, height: 900 });
    await page.goto('about:blank');
    await page.goto(docs('temel-ses'));
    const rows = page.locator('.doc-sounds > li');
    await rows.first().waitFor({ timeout: 30_000 });
    const drawn = await rows.evaluateAll((all) =>
      all.map((row) => {
        const wave = row.querySelector('.doc-wave')!;
        const line = wave.getBoundingClientRect();
        return { name: row.querySelector('code')!.textContent, says: `${wave.getAttribute('role')}: ${wave.getAttribute('aria-label')}`, line: line.width, shape: wave.querySelector('svg path') !== null, beats: [...wave.querySelectorAll('i')].map((mark) => mark.getBoundingClientRect().x - line.x) };
      }),
    );
    if (drawn.length !== sounds.length) say(`${sounds.length} ses var, ${drawn.length} satır çizildi`);
    if (new Set(drawn.map(({ line }) => Math.round(line))).size !== 1) say('dalgaların çizgisi aynı uzunlukta değil');
    for (const { name, audible, from = 0, beats = [] } of sounds) {
      const row = drawn.find((one) => one.name === name);
      const said = `img: ${audible} milisaniye, ${beats.length ? `${beats.length} vuruş` : 'vuruşu yok'}`;
      if (!row?.shape) say(`${name}: dalgası yok`);
      else if (row.says !== said) say(`${name}: "${row.says}" okunuyor, "${said}" olmalı`);
      else if (beats.some((beat, index) => Math.abs(row.beats[index]! - ((beat - from) / 1600) * row.line) > 3)) say(`${name}: vuruş işareti yerinde değil`);
    }
    await page.getByRole('button', { name: `Dinle: ${longest}`, exact: true }).click();
    const playing = page.locator('.doc-sounds > li[data-playing]');
    await playing.waitFor({ timeout: 8000 });
    const cursor = playing.locator('.doc-wave > b');
    if (still) {
      if (await cursor.count()) say('imleç yürüyor');
    } else {
      const at = async () => (await cursor.boundingBox())?.x ?? 0;
      const first = await at();
      await page.waitForTimeout(300);
      if (!first || (await at()) <= first) say('çalarken imleç yürümüyor');
    }
    await page.getByRole('button', { name: `Durdur: ${longest}`, exact: true }).click();
    await playing.waitFor({ state: 'detached', timeout: 4000 }).catch(() => say('durunca satır çalıyor görünüyor'));
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 0) say(`sayfa ${over} px yana taşıyor`);
  });
  return { summary: `${sounds.length} sesin dalgası aynı çizgide; okunan süre, vuruş sayısı ve işaretlerin yeri sesle aynı. Çalarken imleç yürüyor, hareket azaltılınca yalnızca satır belli`, problems };
}

/** Öbür denetimler hikâyeyi çerçevesiz açar. Ziyaretçi ise kabuktan girer: menü, araç çubuğu ve ortada sayfa. */
async function shells(): Promise<Outcome> {
  const problems: string[] = [];
  const doors = brandIds().flatMap((id) => (['storybook', 'native'] as const).map((platform) => `${id === defaultBrand ? '' : `marka/${id}/`}${platform}`));
  const kinds = [{ width: 1280, height: 900 }, { width: 390, height: 844 }];
  await each(doors.flatMap((door) => kinds.map((size) => ({ door, size }))), async ({ door, size }, page) => {
    const say = (what: string) => problems.push(`${door}, ${size.width} px: ${what}`);
    const heard = (error: Error) => say(error.message.split('\n')[0]!);
    page.on('pageerror', heard);
    await page.setViewportSize(size);
    await page.goto(`${base}/${door}/?path=/story/button--primary`);
    const inside = await page.frameLocator('#storybook-preview-iframe').locator('.ds-button, [role=button]').first().waitFor({ timeout: 30_000 }).then(() => true, () => false);
    if (!inside) say('ortadaki sayfa açılmadı');
    // Telefon eninde menü bir çekmecededir.
    if (inside && size.width > 600 && !(await page.locator('#storybook-explorer-tree [data-item-id]').count())) say('menü boş');
    if (inside && door === 'storybook' && size.width > 600) {
      const href = await page.getByRole('link', { name: 'Kitap', exact: true }).first().getAttribute('href', { timeout: 5000 }).catch(() => null);
      if (!href?.endsWith('bilesenler/button/')) say(`araç çubuğundaki "Kitap" bu bileşene gitmiyor: ${href}`);
    }
    page.off('pageerror', heard);
  });
  // Araç çubuğundan seçilen marka kendi derlemesinden, bir çerçevede gelir: ekran o çerçeveyi, çerçeve de pencereyi doldurur.
  const others = brandIds().filter((id) => id !== defaultBrand);
  await each(others.flatMap((id) => (['storybook', 'native'] as const).map((platform) => ({ id, platform }))), async ({ id, platform }, page) => {
    await page.setViewportSize(kinds[1]!);
    await page.goto(story(platform, 'ekranlar-karsilama--default', `brand:${id}`));
    const tall = await page.locator('iframe').first().evaluate((frame) => frame.getBoundingClientRect().height, null, { timeout: 30_000 }).catch(() => 0);
    if (Math.abs(tall - kinds[1]!.height) > 1) problems.push(`${names[platform]}: araç çubuğundan ${id} seçilince ekran ${Math.round(tall)} px boyunda, pencere ${kinds[1]!.height}`);
  });
  return { summary: `${doors.length} kabuk iki ende açılıyor: menü dolu, ortada sayfa var, hata yok. "Kitap" açık bileşenin sayfasına gidiyor. Araç çubuğundan seçilen ${others.length} marka pencereyi dolduruyor`, problems };
}
/** Hareketin duran karesi doğru, canlı karesi yanlış olabilir: tarayıcı oynatırken başka bir yoldan çizer. Bu yüzden ekranın kendisi filme alınır. */
async function opening(): Promise<Outcome> {
  const problems: string[] = [];
  const rows = tokenRows();
  await each(['storybook', 'native'] as const satisfies Platform[], async (platform, page) => {
    await open(page, story(platform, 'ekranlar-karsilama--default'));
    const [fill, shade, paper] = (['fill', 'shade', 'paper'] as const).map((name) => {
      const { light } = rows.get(`screen-transition.cover.${name}`)!.value as { light: string };
      return [1, 3, 5].map((at) => parseInt(light.slice(at, at + 2), 16));
    }) as [number[], number[], number[]];
    /** Kapak döndükçe koyulaşır: rengi iki rengin arasındadır. */
    const on = (dot: number[]) => (dot.every((value, at) => Math.abs(value - paper[at]!) < 14) ? 'paper' : dot.every((value, at) => value > Math.min(fill[at]!, shade[at]!) - 14 && value < Math.max(fill[at]!, shade[at]!) + 14) ? 'cover' : 'other');
    const film = await page.context().newCDPSession(page);
    let seen = false;
    // Yüklü makinede kare atlanabilir. Düz kalan kapak ise hiçbir denemede açık görünmez.
    for (let turn = 0; turn < 3 && !seen; turn++) {
      if (turn) await open(page, story(platform, 'ekranlar-karsilama--default'));
      const frames: Buffer[] = [];
      const keep = ({ data, sessionId }: { data: string; sessionId: number }) => { frames.push(Buffer.from(data, 'base64')); void film.send('Page.screencastFrameAck', { sessionId }).catch(() => undefined); };
      film.on('Page.screencastFrame', keep);
      await film.send('Page.startScreencast', { format: 'png', everyNthFrame: 1 });
      await page.getByRole('button', { name: 'Open it' }).click();
      await page.getByText('Where first?').first().waitFor({ timeout: 8000 });
      await page.waitForTimeout(900);
      await film.send('Page.stopScreencast');
      film.off('Page.screencastFrame', keep);
      seen = frames.some((frame) => {
        const { width, height, data } = PNG.sync.read(frame);
        const row = Array.from({ length: width }, (_, x) => { const at = (Math.round(height * 0.3) * width + x) * 4; return on([data[at]!, data[at + 1]!, data[at + 2]!]); });
        const share = (from: number, to: number, what: string) => row.slice(Math.round(width * from), Math.round(width * to)).filter((ink) => ink === what).length / (width * (to - from));
        return share(0, 0.35, 'cover') > 0.05 && share(0.7, 1, 'paper') > 0.8;
      });
    }
    if (!seen) problems.push(`${names[platform]}: pasaport açılırken hiçbir karede solda kapak, sağda sayfa birlikte görünmedi`);
  }, { viewport: { width: 390, height: 844 } });
  return { summary: 'Pasaportun kapağı iki platformda canlı karelerde sol kenarından açılıyor', problems };
}

/** Telefon denemeleri bir hikâyeyi açar ve ilk sözünü bekler. Söz değişince deneme telefonda iki dakika bekleyip düşer; burada saniyede bulunur. */
async function touchWords(): Promise<Outcome> {
  const problems: string[] = [];
  const folder = join(root, 'apps/mobile/touch');
  const flows = readdirSync(folder).filter((file) => file.endsWith('.yaml')).flatMap((file) => [...readFileSync(join(folder, file), 'utf8').matchAll(/STORY: (\S+)\n\s+FIRST: (.+)/g)].map(([, id, first]) => ({ file, id: id!, first: first! })));
  await each(flows, async ({ file, id, first }, page) => {
    await open(page, story('native', id));
    const words = new RegExp(`^${first}$`);
    const seen = await page.getByText(words).or(page.getByLabel(words)).first().waitFor({ timeout: 15_000 }).then(() => true, () => false);
    if (!seen) problems.push(`${file}: ${id} hikâyesinde "${first}" görünmüyor`);
  }, { viewport: { width: 390, height: 844 } });
  return { summary: `${flows.length} telefon denemesinin beklediği ilk söz ekranda`, problems };
}

const tests: Record<string, () => Promise<Outcome>> = { kabuk: shells, kapak: opening, dokunma: touchWords, kapsam: coverage, token, boylar: sizes, renk: sight, ekranlar: screens, amblem: emblems, klavye: keyboard, sayfalar: pages, ilkekran: firstScreen, parcalar: parts, olculer: measures, iz: trace, harita: atlas, markalar: brandsTogether, studyo: studio, rontgen: numbered, dalga: waves, cubuk: toolbar, uzun: stress };
const left = values.haric?.split(',') ?? [];
const chosen = (values.only?.split(',') ?? Object.keys(tests)).filter((id) => !left.includes(id));
const results: Record<string, Outcome> = {};
for (const id of chosen) {
  const started = performance.now();
  // Alt komutun hatası iletinin başında değil sonundadır.
  const outcome = await tests[id]!().catch((error: Error & { stdout?: Buffer; stderr?: Buffer }) => ({ summary: '', problems: [`deneme yarıda kaldı: ${error.message.slice(0, 300)}\n${`${error.stdout ?? ''}${error.stderr ?? ''}`.trim().slice(-1500)}`] }));
  results[id] = outcome;
  const seconds = ((performance.now() - started) / 1000).toFixed(0);
  console.log(outcome.problems.length ? `✗ ${id} (${seconds} sn)\n${outcome.problems.map((problem) => `    ${problem}`).join('\n')}` : `✓ ${id}: ${outcome.summary} (${seconds} sn)`);
}
await browser.close();
if (values.json) writeFileSync(values.json, JSON.stringify(results, null, 1));
process.exitCode = Object.values(results).some(({ problems }) => problems.length) ? 1 : 0;
