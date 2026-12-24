// Storybook'taki her hikâyeyi gerçek tarayıcıda denetler. Storybook açık olmalı ya da --base ile derlenmiş site verilmeli.
//   node scripts/audit.ts                    hepsi          node scripts/audit.ts button card     yalnızca bu bileşenler
//   --native   native Storybook (6007)       --jobs 4       --json rapor.json                     --base http://…
//   --browser firefox   Firefox ya da webkit (Safari'nin motoru); verilmezse Chromium
//   --self-test   Storybook gerekmez: bilerek bozuk örneklerin hepsini yakalıyor mu?
//
// Bakılanlar: hata, axe (WCAG 2.2 AA, açık ve koyu), 320-1280 px'te yana taşma, %200 yazıda taşma ve kesilen metin,
// 48 px dokunma alanı, 15 px'ten küçük yazı, azaltılmış harekette süren animasyon.
// Hikâye bir kuralın dışındaysa nedenini yazar: parameters: { audit: { ignore: ['target'], why: '…' } }
import { createRequire } from 'node:module';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import type { Browser, Page } from 'playwright';

const require = createRequire(new URL('../packages/react/package.json', import.meta.url));
const playwright = require('playwright') as typeof import('playwright');
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const { values: options, positionals: wanted } = parseArgs({
  allowPositionals: true,
  options: { base: { type: 'string' }, native: { type: 'boolean' }, jobs: { type: 'string', default: '4' }, json: { type: 'string' }, 'self-test': { type: 'boolean' }, browser: { type: 'string', default: 'chromium' } },
});
const base = options.base ?? `http://127.0.0.1:${options.native ? 6007 : 6006}`;
const widths = [320, 360, 390, 600, 840, 1280, 1920];
const { components } = await import('./lib/components.ts');
const audienceOf = (story: string) => components.find((c) => story.startsWith(`${c.id}--`))?.audience ?? [];

interface StoryEntry { id: string; type: string; title: string; name: string }
interface Problem { story: string; rule: string; where: string; detail: string }
interface Found { rule: string; detail: string }

/** Sayfanın içinde koşar: kendi kurallarımız. */
function inspect(checks: string[]): Found[] {
  const root = document.querySelector('#storybook-root')!;
  const found: Found[] = [];
  const name = (el: Element) => `${el.tagName.toLowerCase()}${el.getAttribute('class') ? '.' + el.getAttribute('class')!.split(' ')[0] : ''}${el.textContent ? ` "${el.textContent.trim().slice(0, 40)}"` : ''}`;
  const visible = (el: Element) => (el as HTMLElement).checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) !== false && el.getBoundingClientRect().width > 1;
  const all = [...document.body.querySelectorAll('*')].filter((el) => root.contains(el) || el.closest('[data-theme]'));

  if (checks.includes('overflow')) {
    const extra = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    if (extra > 0) {
      const wide = all.filter((el) => visible(el) && el.getBoundingClientRect().right > document.documentElement.clientWidth + 1).slice(0, 3);
      found.push({ rule: 'overflow', detail: `yana ${extra} px taşıyor: ${wide.map(name).join(' | ')}` });
    }
  }
  if (checks.includes('clipped')) {
    for (const el of all) {
      const style = getComputedStyle(el);
      if (!/hidden|clip/.test(style.overflowY + style.overflowX) || style.webkitLineClamp !== 'none' || !visible(el)) continue;
      if (el.closest('.tg-hidden, [aria-hidden="true"], [data-clip]') || ![...el.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim())) continue;
      if (el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2) found.push({ rule: 'clipped', detail: `metin kesiliyor: ${name(el)}` });
    }
  }
  if (checks.includes('small-text')) {
    for (const el of all) {
      if (!visible(el) || el.closest('.tg-hidden, svg')) continue;
      if (![...el.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim())) continue;
      const size = parseFloat(getComputedStyle(el).fontSize);
      if (size < 14.99) found.push({ rule: 'small-text', detail: `${size} px yazı: ${name(el)}` });
    }
  }
  /** Native önizlemede `hitSlop` çizilmez. Cihazdaki dokunma alanı React'in tuttuğu değerden okunur. */
  const nativeTarget = (el: Element): { width: number; height: number } | null => {
    type Fiber = { return: Fiber | null; stateNode: unknown; memoizedProps: { hitSlop?: Partial<Record<'top' | 'bottom' | 'left' | 'right', number>> } | null };
    const key = Object.keys(el).find((name) => name.startsWith('__reactFiber$'));
    let host = el;
    for (let fiber = key ? (el as unknown as Record<string, Fiber>)[key]! : null, depth = 0; fiber && depth < 24; fiber = fiber.return, depth++) {
      if (fiber.stateNode instanceof Element) host = fiber.stateNode;
      const slop = fiber.memoizedProps?.hitSlop;
      if (!slop) continue;
      const box = host.getBoundingClientRect();
      return { width: box.width + (slop.left ?? 0) + (slop.right ?? 0), height: box.height + (slop.top ?? 0) + (slop.bottom ?? 0) };
    }
    return null;
  };
  if (checks.includes('target')) {
    const targets = all.filter((el) => el.matches('button, a[href], input:not([type=hidden]), select, textarea, summary, [role=button], [role=radio], [role=checkbox], [role=switch], [role=tab], [role=option], [role=menuitem], [role=slider], [role=link]') && visible(el));
    for (const el of targets) {
      if (el.closest('[inert]') || (el.matches('a') && getComputedStyle(el).display === 'inline')) continue;
      el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
      const box = el.getBoundingClientRect();
      const device = nativeTarget(el);
      if (device && device.width >= 47.5 && device.height >= 47.5) continue;
      const [cx, cy] = [box.left + box.width / 2, box.top + box.height / 2];
      const owner = el.closest('label') ?? (el.id ? document.querySelector(`label[for="${CSS.escape(el.id)}"]`) : null);
      const mine = (x: number, y: number) => {
        if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) return true;
        const hit = document.elementFromPoint(x, y);
        return !!hit && (el.contains(hit) || hit.contains(el) && !!hit.closest('button, label, .tg-press, [role=slider], [data-target]') || !!owner?.contains(hit) || !!hit.closest('[data-target]')?.contains(el));
      };
      // Ortadan bir yöne kaç piksel hâlâ bu hedefe ait? Alan yalnızca bir yana da uzayabilir; toplamına bakılır.
      const reach = (dx: number, dy: number) => {
        let far = 0;
        while (far < 48 && mine(cx + dx * (far + 1), cy + dy * (far + 1))) far++;
        return far;
      };
      const wide = box.width >= 47.5 || reach(-1, 0) + reach(1, 0) >= 46;
      const tall = box.height >= 47.5 || reach(0, -1) + reach(0, 1) >= 46;
      if (!wide || !tall) found.push({ rule: 'target', detail: `${Math.round(box.width)} × ${Math.round(box.height)} px, dokunma alanı 48 px değil: ${name(el)} ${el.getAttribute('aria-label') ?? ''}` });
    }
  }
  if (checks.includes('motion')) {
    for (const animation of document.getAnimations()) {
      const timing = animation.effect?.getComputedTiming();
      const target = (animation.effect as KeyframeEffect | null)?.target;
      if (animation.playState === 'running' && Number(timing?.duration) > 160) found.push({ rule: 'motion', detail: `azaltılmış harekette ${timing?.duration} ms süren hareket: ${target ? name(target) : ''}` });
    }
  }
  return found;
}

async function settle(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const finite = document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations !== Infinity);
    await Promise.race([Promise.allSettled(finite.map((a) => a.finished)), new Promise((resolve) => setTimeout(resolve, 1500))]);
    await new Promise((resolve) => setTimeout(resolve, 60));
  });
}

const runAxe = (page: Page): Promise<Found[]> =>
  page.evaluate(async () => {
    const off = { enabled: false };
    const { violations } = await (window as unknown as { axe: typeof import('axe-core') }).axe.run(document.body, {
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
      // Tek bileşen bir sayfa değildir: sayfa düzeni kuralları ekranlarda denetlenir. Hedef boyunu kendi kuralımız ölçer.
      rules: { region: off, 'page-has-heading-one': off, 'heading-order': off, 'target-size': off, 'landmark-one-main': off, 'landmark-unique': off, 'landmark-no-duplicate-banner': off, 'landmark-no-duplicate-contentinfo': off, 'landmark-no-duplicate-main': off },
    });
    return violations.map((v) => ({ rule: `axe:${v.id}`, detail: `${v.help}: ${v.nodes.slice(0, 3).map((n) => `${n.html.slice(0, 140)}${n.any[0]?.message ? ` (${n.any[0].message.slice(0, 120)})` : ''}`).join(' | ')}` }));
  });

/** Kutlama gibi sırayla beliren ekranda yazı ölçüm anında yarı saydam olabilir. Sorun görülürse hareket bitince yeniden bakılır; hâlâ duruyorsa gerçektir. */
async function axeSettled(page: Page): Promise<Found[]> {
  const found = await runAxe(page);
  if (!found.length) return found;
  // En uzun hareket şehir kutlamasıdır: 2800 ms.
  await page.waitForTimeout(3000);
  await settle(page);
  return runAxe(page);
}

/**
 * Pencere daralınca native önizleme kırılımı ölçümden sonra uygular, düzen birkaç kare geç oturur.
 * Bir sorun görülürse yarım saniyeye kadar yeniden bakılır; hâlâ duruyorsa gerçektir.
 */
async function inspectSettled(page: Page, rules: Parameters<typeof inspect>[0]) {
  let found = await page.evaluate(inspect, rules);
  for (let look = 0; found.length > 0 && look < 5; look++) {
    await page.waitForTimeout(100);
    found = await page.evaluate(inspect, rules);
  }
  return found;
}

/** Hikâyeyi sayfayı yeniden yüklemeden açar: yüzlerce hikâye dakikalar değil saniyeler sürer. */
async function show(page: Page, story: StoryEntry, globals: Record<string, string>): Promise<string | null> {
  await page.setViewportSize({ width: 390, height: 844 });
  const failed = await page.evaluate(
    ({ id, globals }) =>
      new Promise<string | null>((resolve) => {
        document.documentElement.style.fontSize = '';
        window.scrollTo(0, 0);
        const channel = (window as unknown as { __STORYBOOK_ADDONS_CHANNEL__: { on(e: string, f: (x: unknown) => void): void; off(e: string, f: (x: unknown) => void): void; emit(e: string, x: unknown): void } }).__STORYBOOK_ADDONS_CHANNEL__;
        const events = ['storyRendered', 'storyErrored', 'storyThrewException', 'storyMissing', 'playFunctionThrewException'];
        const listeners = events.map((event) => {
          const listener = (payload: unknown) => {
            if (event === 'storyRendered' && (typeof payload === 'string' ? payload : (payload as { storyId?: string })?.storyId) !== id) return;
            listeners.forEach(([name, fn]) => channel.off(name, fn));
            const error = payload as { message?: string; description?: string } | undefined;
            resolve(event === 'storyRendered' ? null : `${event}: ${error?.message ?? error?.description ?? ''}`);
          };
          channel.on(event, listener);
          return [event, listener] as const;
        });
        channel.emit('updateGlobals', { globals });
        channel.emit('setCurrentStory', { storyId: id, viewMode: 'story' });
        setTimeout(() => resolve('10 saniyede çizilmedi'), 10_000);
      }),
    { id: story.id, globals },
  );
  await settle(page);
  return failed;
}

/** Bir sekme sırayla hikâyeleri gezer. */
async function work(browser: Browser, queue: StoryEntry[], problems: Problem[]) {
  const first = queue[0];
  if (!first) return;
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await context.addInitScript({ content: axeSource });
  const page = await context.newPage();
  let current = first.id;
  page.on('pageerror', (error) => problems.push({ story: current, rule: 'error', where: '', detail: error.message.slice(0, 300) }));
  page.on('console', (message) => {
    if (message.type() === 'error' && !message.text().includes('404')) problems.push({ story: current, rule: 'console', where: '', detail: message.text().slice(0, 300) });
  });
  /** Storybook değişen dosyaları hazırlarken sayfa geç açılabilir ya da açılırken yenilenebilir. */
  const open = async (id: string) => {
    for (let round = 1; ; round++) {
      try {
        await page.goto(`${base}/iframe.html?id=${encodeURIComponent(id)}&viewMode=story&globals=a11y.manual:!true`, { waitUntil: 'load' });
        await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount || document.body.classList.contains('sb-show-errordisplay'), null, { timeout: 60_000 });
        return;
      } catch (error) {
        if (round === 3) throw error;
      }
    }
  };
  await open(first.id);
  const again = new Set<string>();
  for (let story = queue.shift(); story; story = queue.shift()) {
    current = story.id;
    const own: Problem[] = [];
    const add = (where: string, list: Found[]) => list.forEach((item) => own.push({ story: current, where, ...item }));
    let ignore: string[] = [];
    try {
      for (const theme of ['light', 'dark']) {
        const failed = await show(page, story, { theme, contrast: 'normal', audience: 'child', motion: 'auto' });
        if (failed) {
          add(theme, [{ rule: 'error', detail: failed.slice(0, 300) }]);
          break;
        }
        ignore = await page.evaluate(() => (window as unknown as { __STORYBOOK_PREVIEW__?: { currentRender?: { story?: { parameters?: { audit?: { ignore?: string[] } } } } } }).__STORYBOOK_PREVIEW__?.currentRender?.story?.parameters?.audit?.ignore ?? []);
        add(theme, await axeSettled(page));
        if (theme === 'light') {
          add('390', await page.evaluate(inspect, ['small-text', 'target', 'clipped']));
          for (const width of widths) {
            await page.setViewportSize({ width, height: 844 });
            await page.waitForTimeout(30);
            add(`${width}`, await inspectSettled(page, ['overflow']));
          }
          for (const width of [390, 1280]) {
            await page.setViewportSize({ width, height: 844 });
            await page.evaluate(() => {
              document.documentElement.style.fontSize = '200%';
            });
            await page.waitForTimeout(60);
            add(`${width}, yazı %200`, await inspectSettled(page, ['overflow', 'clipped']));
          }
        }
      }
      // Bütün durumları gösteren hikâye yüksek kontrastta ve öbür kitlede de denetlenir.
      if (story.id.endsWith('--overview')) {
        for (const theme of ['light', 'dark'])
          if (!(await show(page, story, { theme, contrast: 'high', motion: 'auto' }))) add(`${theme}, yüksek kontrast`, await axeSettled(page));
        if (audienceOf(story.id).length === 2 && !(await show(page, story, { theme: 'light', contrast: 'normal', audience: 'adult' }))) {
          add('yetişkin', await axeSettled(page));
          add('yetişkin', await page.evaluate(inspect, ['small-text', 'target', 'clipped', 'overflow']));
        }
      }
      const failed = await show(page, story, { theme: 'light', contrast: 'normal', audience: 'child', motion: 'reduce' });
      if (!failed) add('azaltılmış hareket', await page.evaluate(inspect, ['motion']));
    } catch (error) {
      // Bir dosya değişince Storybook sayfayı yeniler ve denetim yarıda kalır: aynı hikâye bir kez daha denenir.
      if (!again.has(story.id)) {
        again.add(story.id);
        queue.unshift(story);
        await open(story.id);
        continue;
      }
      own.push({ story: story.id, rule: 'crash', where: '', detail: String(error).slice(0, 300) });
    }
    problems.push(...own.filter((problem) => !ignore.includes(problem.rule.replace('axe:', '')) && !ignore.includes(problem.rule)));
  }
  await context.close();
}

/** Denetçinin kendisi: her kural bilerek bozulmuş bir örneği yakalamalı, sağlam örneğe dokunmamalı. */
async function selfTest(browser: Browser): Promise<void> {
  const cases: [string, string, string[]][] = [
    ['overflow', '<div style="width:900px;height:20px">geniş</div>', ['overflow']],
    ['clipped', '<div style="width:60px;height:18px;overflow:hidden;font-size:16px">kesilen uzun metin burada</div>', ['clipped']],
    ['small-text', '<p style="font-size:12px">küçük</p>', ['small-text']],
    ['target', '<button style="width:30px;height:30px;padding:0;font-size:16px">x</button><button style="width:30px;height:30px;padding:0;font-size:16px">y</button>', ['target']],
    ['motion', '<style>@keyframes k{to{transform:translateX(9px)}}</style><div style="animation:k 900ms infinite">döner</div>', ['motion']],
    ['axe:color-contrast', '<p style="font-size:16px;color:#bbb;background:#fff">soluk</p>', ['axe']],
    ['axe:button-name', '<button style="width:60px;height:60px"></button>', ['axe']],
  ];
  const good = '<button style="width:120px;height:48px;font-size:16px;color:#000;background:#fff">Tamam</button>';
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const look = async (html: string, checks: string[]) => {
    await page.setContent(`<html lang="tr"><title>t</title><body style="margin:8px"><div id="storybook-root">${html}</div></body></html>`);
    await page.addScriptTag({ content: axeSource });
    return (checks[0] === 'axe' ? await runAxe(page) : await page.evaluate(inspect, checks)).map((item) => item.rule);
  };
  for (const [rule, html, checks] of cases) {
    if (!(await look(html, checks)).includes(rule)) throw new Error(`Denetçi "${rule}" örneğini yakalamadı.`);
    const noise = (await look(good, checks)).filter((found) => found === rule);
    if (noise.length) throw new Error(`Denetçi sağlam örnekte "${rule}" gördü.`);
  }
  await context.close();
  console.log(`Denetçi ${cases.length} bozuk örneğin hepsini yakaladı, sağlam örneğe dokunmadı.`);
}

const local = '/opt/pw-browsers/chromium';
const engine = options.browser as 'chromium' | 'firefox' | 'webkit';
const browser = await playwright[engine].launch(engine === 'chromium' && existsSync(local) ? { executablePath: local, args: ['--no-sandbox'] } : {});
if (options['self-test']) {
  await selfTest(browser);
  await browser.close();
  process.exit(0);
}

const index = (await (await fetch(`${base}/index.json`)).json()) as { entries: Record<string, StoryEntry> };
const stories = Object.values(index.entries).filter((entry) => entry.type === 'story' && (wanted.length === 0 || wanted.some((id) => entry.id.startsWith(`${id}--`) || entry.id === id)));
if (stories.length === 0) throw new Error(`Hikâye bulunamadı: ${wanted.join(', ')}`);

const queue = [...stories];
const problems: Problem[] = [];
await Promise.all(Array.from({ length: Math.min(Number(options.jobs), Math.ceil(stories.length / 4)) }, () => work(browser, queue, problems)));
await browser.close();

const lines = new Map<string, string[]>();
for (const { story, rule, where, detail } of problems) {
  const key = `${story}  ${rule}  ${detail}`;
  lines.set(key, [...(lines.get(key) ?? []), where]);
}
for (const [line, where] of [...lines].sort()) console.log(`✗ ${line}  [${[...new Set(where)].filter(Boolean).join(', ')}]`);
console.log(`${stories.length} hikâye denetlendi, ${new Set(problems.map((p) => p.story)).size} hikâyede ${lines.size} sorun.`);
if (options.json) writeFileSync(options.json, JSON.stringify({ stories: stories.length, problems }, null, 1));
process.exitCode = problems.length ? 1 : 0;
