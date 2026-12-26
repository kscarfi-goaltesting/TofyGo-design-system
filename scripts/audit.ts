// Storybook'taki her hikâyeyi gerçek tarayıcıda denetler. Storybook açık olmalı ya da --base ile derlenmiş site verilmeli.
//   node scripts/audit.ts                    hepsi          node scripts/audit.ts button card     yalnızca bu bileşenler
//   --native   native Storybook (6007)       --jobs 4       --json rapor.json                     --base http://…
//   --browser firefox   Firefox ya da webkit (Safari'nin motoru); verilmezse Chromium
//   --rules gap,target   yalnızca bu ölçümler (axe hiç koşmaz)
//   --every-mode   yüksek kontrast ve öbür kitle her hikâyede (`pnpm verify` bunu yalnızca axe için koşar)
//   --self-test   Storybook gerekmez: bilerek bozuk örneklerin hepsini yakalıyor mu?
//
// Bakılanlar: hata, axe (WCAG 2.2 AA, açık ve koyu), 320-1280 px'te yana taşma, %200 yazıda taşma ve kesilen metin,
// dar ekranda ve %200 yazıda harf ortasından bölünen kelime,
// 48 px dokunma alanı, komşu dokunma alanları arasında 8 px, 15 px'ten küçük yazı, azaltılmış harekette süren animasyon,
// çocuk ekranında kırmızı ve ekranda ikinci dolu kırmızı buton, basılan parçaya ulaşmayan kenar ve ton (`lost`).
// Hikâye bir kuralın dışındaysa nedenini yazar: parameters: { audit: { ignore: ['target'], why: '…' } }
// `previewOnly: true`: kural web'de geçerlidir, yalnızca native önizlemede sayılmaz (cihazın yaptığı işi tarayıcı bilmiyorsa).
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import type { Browser, Page } from 'playwright';
import { chromiumOptions } from './lib/browser.ts';
import { inspect, known, reds, settle, type Found } from './lib/inspect.ts';
import { joined } from './lib/joined.ts';
import { showStory } from './lib/story.ts';
import { previewOf } from './lib/preview.ts';

const require = createRequire(new URL('../packages/react/package.json', import.meta.url));
const playwright = require('playwright') as typeof import('playwright');
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const { values: options, positionals: wanted } = parseArgs({
  allowPositionals: true,
  options: { base: { type: 'string' }, native: { type: 'boolean' }, jobs: { type: 'string', default: '4' }, json: { type: 'string' }, 'self-test': { type: 'boolean' }, rules: { type: 'string' }, 'every-mode': { type: 'boolean' }, browser: { type: 'string', default: 'chromium' } },
});
const base = options['self-test'] ? '' : await previewOf(options.native ?? false, options.base);
const widths = [320, 360, 390, 600, 840, 1280, 1920];
const { components } = await import('./lib/components.ts');
/** Durum adları matristen gelir: `text-field--not-yet`, `checkbox--checked`. Duran ekran görüntüsünde bulunmayanlar (üstüne gelme, odak, basma) sayılmaz. */
const states = new Set([...components.flatMap((component) => component.states).filter((state) => /^[a-z-]+$/.test(state) && !['hover', 'focus', 'pressed'].includes(state)), 'danger', 'chosen', 'selecting', 'unavailable']);
/** Bu hikâyeler dört renk modunda ve iki kitlede denetlenir: bütün görünümler, durumlar ve örnek ekranlar. */
const everyMode = ({ id }: StoryEntry) => options['every-mode'] || id.endsWith('--overview') || id.startsWith('ekranlar-') || [...states].some((state) => `-${id.split('--')[1]}-`.includes(`-${state}-`));
const audienceOf = (story: string) => components.find((c) => story.startsWith(`${c.id}--`))?.audience ?? [];

interface StoryEntry { id: string; type: string; title: string; name: string }
interface Problem { story: string; rule: string; where: string; detail: string }
const only = options.rules?.split(',');
const wants = (rule: string) => only?.includes(rule) ?? true;
const look = (page: Page, rules: string[], theme: 'light' | 'dark' = 'light'): Promise<Found[]> => page.evaluate(inspect, { ...known, checks: rules.filter(wants), joined, theme });

const runAxe = (page: Page): Promise<Found[]> =>
  !wants('axe') ? Promise.resolve([]) : page.evaluate(async () => {
    const off = { enabled: false };
    // Örnek ekran bütün bir sayfadır: ana bölgesi ve başlık sırası da denetlenir. Telefonun önizlemesinde sayfa bölgesi yoktur.
    const isPage = new URLSearchParams(location.search).get('id')?.startsWith('ekranlar-') && !location.pathname.includes('/native/');
    const layout = { enabled: Boolean(isPage) };
    const { violations } = await (window as unknown as { axe: typeof import('axe-core') }).axe.run(document.body, {
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
      // Tek bileşen bir sayfa değildir: sayfa düzeni kuralları ekranlarda denetlenir. Hedef boyunu kendi kuralımız ölçer.
      rules: { region: off, 'target-size': off, 'landmark-unique': off, 'landmark-no-duplicate-banner': off, 'landmark-no-duplicate-contentinfo': off, 'page-has-heading-one': layout, 'heading-order': layout, 'landmark-one-main': layout, 'landmark-no-duplicate-main': layout },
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
async function inspectSettled(page: Page, rules: string[], theme: 'light' | 'dark' = 'light') {
  let found = await look(page, rules, theme);
  for (let round = 0; found.length > 0 && round < 5; round++) {
    await page.waitForTimeout(100);
    found = await look(page, rules, theme);
  }
  return found;
}

/** Hikâyedeki en büyük yazının boyu; yazısı yoksa 0. */
const biggestText = (page: Page): Promise<number> =>
  page.evaluate(() =>
    Math.max(0, ...[...document.querySelectorAll('#storybook-root *')].filter((el) => [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim())).map((el) => Number.parseFloat(getComputedStyle(el).fontSize))),
  );
/** Yazısı olan kaç hikâyeye %200 ile bakıldı, kaçında yazı gerçekten büyüdü. Hiçbirinde büyümüyorsa o adım bir şey ölçmemiştir. */
const enlarged = { asked: 0, grew: 0 };

async function show(page: Page, story: StoryEntry, globals: Record<string, string>): Promise<string | null> {
  await page.setViewportSize({ width: 390, height: 844 });
  const failed = await showStory(page, { id: story.id, globals });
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
      const failed = await show(page, story, { theme: 'light', contrast: 'normal', audience: 'child', motion: 'auto' });
      if (failed) add('light', [{ rule: 'error', detail: failed.slice(0, 300) }]);
      else {
        const audit = await page.evaluate(() => (window as unknown as { __STORYBOOK_PREVIEW__?: { currentRender?: { story?: { parameters?: { audit?: { ignore?: string[]; previewOnly?: boolean } } } } } }).__STORYBOOK_PREVIEW__?.currentRender?.story?.parameters?.audit);
        if (audit && (options.native || !audit.previewOnly)) ignore = audit.ignore ?? [];
        add('light', await axeSettled(page));
        add('390', await inspectSettled(page, ['small-text', 'target', 'gap', 'clipped', 'danger', 'lost']));
        for (const width of widths) {
          const rules = ['overflow', ...(width === 1280 ? ['gap'] : []), ...(width === 320 ? ['word'] : [])].filter(wants);
          if (!rules.length) continue;
          await page.setViewportSize({ width, height: 844 });
          await page.waitForTimeout(30);
          add(`${width}`, await inspectSettled(page, rules));
        }
        const enlarges = wants('overflow') || wants('clipped') || wants('word');
        const normal = enlarges ? await biggestText(page) : 0;
        for (const width of enlarges ? [360, 390, 1280] : []) {
          await page.setViewportSize({ width, height: 844 });
          await page.evaluate(() => {
            document.documentElement.style.fontSize = '200%';
          });
          await page.waitForTimeout(60);
          add(`${width}, yazı %200`, await inspectSettled(page, ['overflow', 'clipped', ...(width === 360 ? ['word'] : [])]));
        }
        if (normal > 0) {
          enlarged.asked += 1;
          if ((await biggestText(page)) > normal * 1.2) enlarged.grew += 1;
        }
        // Koyu mod her hikâyede; yüksek kontrast ve öbür kitle bütün durumları gösterenlerde, durum hikâyelerinde ve ekranlarda.
        const modes: [string, Record<string, string>][] = [['dark', { theme: 'dark' }], ...(everyMode(story) ? ([['light, yüksek kontrast', { contrast: 'high' }], ['dark, yüksek kontrast', { theme: 'dark', contrast: 'high' }]] as [string, Record<string, string>][]) : [])];
        for (const [where, globals] of wants('axe') ? modes : wants('danger') ? modes.slice(0, 1) : []) {
          const broken = await show(page, story, { theme: 'light', contrast: 'normal', audience: 'child', motion: 'auto', ...globals });
          add(where, broken ? [{ rule: 'error', detail: broken.slice(0, 300) }] : await axeSettled(page));
          if (!broken && where === 'dark') add(where, await inspectSettled(page, ['danger'], 'dark'));
        }
        if (everyMode(story) && audienceOf(story.id).length !== 1) {
          const broken = await show(page, story, { theme: 'light', contrast: 'normal', audience: 'adult', motion: 'auto' });
          add('yetişkin', broken ? [{ rule: 'error', detail: broken.slice(0, 300) }] : await axeSettled(page));
          if (!broken) add('yetişkin', await inspectSettled(page, ['small-text', 'target', 'gap', 'clipped', 'overflow', 'danger']));
        }
        if (wants('motion') && !(await show(page, story, { theme: 'light', contrast: 'normal', audience: 'child', motion: 'reduce' }))) add('azaltılmış hareket', await look(page, ['motion']));
      }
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
  type Case = [rule: string, html: string, checks: string[], page?: { brand: string; theme: 'light' | 'dark' }];
  const cases: Case[] = [
    ['overflow', '<div style="width:900px;height:20px">geniş</div>', ['overflow']],
    ['clipped', '<div style="width:60px;height:18px;overflow:hidden;font-size:16px">kesilen uzun metin burada</div>', ['clipped']],
    ['word', '<p style="width:60px;font-size:16px;overflow-wrap:anywhere">karşılaştırma</p>', ['word']],
    ['small-text', '<p style="font-size:12px">küçük</p>', ['small-text']],
    ['target', '<button style="width:30px;height:30px;padding:0;font-size:16px">x</button><button style="width:30px;height:30px;padding:0;font-size:16px">y</button>', ['target']],
    ['gap', '<button style="width:60px;height:60px">Bir</button><button style="width:60px;height:60px;margin-left:4px">İki</button>', ['gap']],
    // Aralığı görünmeyen pay kapatıyor: kutuların arası 12 px, dokunma alanlarının arası 0.
    ['gap', '<style>.p{position:relative;width:36px;height:36px;padding:0;margin-right:12px}.p::after{content:"";position:absolute;inset:-6px}</style><button class="p">B</button><button class="p">C</button>', ['gap']],
    ['gap', '<div style="border:1px solid"><input aria-label="Ad" style="border:0;height:48px;background:none"><button style="width:60px;height:48px;border:0">Temizle</button></div><button style="width:200px;height:48px;display:block">Devam</button>', ['gap']],
    // Her markanın kendi kırmızısıyla, iki temada: denetçi yalnızca varsayılan markanınkini bilseydi öbürlerinde susardı.
    ...Object.entries(reds).flatMap(([brand, themes]) =>
      (['light', 'dark'] as const).flatMap((theme): Case[] => {
        const { fill } = themes[theme];
        const button = (words: string) => `<button style="width:120px;height:48px;margin-right:8px;font-size:16px;background:${fill};color:#fff">${words}</button>`;
        return [
          ['danger', button('Sil') + button('Kapat'), ['danger'], { brand, theme }],
          ['danger', `<div data-audience="child"><p style="font-size:16px;color:${fill}">Olmadı</p></div>`, ['danger'], { brand, theme }],
        ];
      }),
    ),
    ['lost', '<style>:where(.ds-press){--_line:initial}.ds-x{--_line:2px}.ds-x__go{border:var(--_line) solid}</style><div class="ds-x"><button class="ds-press ds-x__go" style="width:60px;height:60px">Bir</button></div>', ['lost']],
    ['motion', '<style>@keyframes k{to{transform:translateX(9px)}}</style><div style="animation:k 900ms infinite">döner</div>', ['motion']],
    ['axe:color-contrast', '<p style="font-size:16px;color:#bbb;background:#fff">soluk</p>', ['axe']],
    ['axe:button-name', '<button style="width:60px;height:60px"></button>', ['axe']],
  ];
  const plain = 'font-size:16px;color:#000;background:#fff';
  /** Sağlam örnek: 8 px aralık, tek kutudaki alan ve düğmesi, silinebilir etiket, kayan kutudan taşan (görünmeyen kısmı yandakine değen) buton. */
  const good = `<button style="width:120px;height:48px;${plain}">Tamam</button><button style="width:120px;height:48px;margin-left:8px;${plain}">Sonra</button>
    <div style="display:flex;margin-top:8px;border:1px solid;width:300px"><input aria-label="Ad" style="border:0;height:48px;${plain};background:none"><button style="width:90px;height:48px;border:0;${plain}">Temizle</button></div>
    <div style="display:flex;margin-top:8px"><button style="width:120px;height:48px;${plain}">Class 4B</button><button aria-label="Remove Class 4B" style="width:48px;height:48px;${plain}">x</button></div>
    <div style="display:flex;gap:16px;margin-top:8px"><div style="width:80px;overflow-x:auto"><button style="width:92px;height:48px;${plain}">Reading</button></div><button style="width:120px;height:48px;${plain}">Writing</button></div>`;
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const read = async (html: string, checks: string[], { brand, theme }: NonNullable<Case[3]> = { brand: known.home, theme: 'light' }) => {
    await page.setContent(`<html lang="tr" data-brand="${brand}"><title>t</title><body style="margin:8px"><div id="storybook-root">${html}</div></body></html>`);
    await page.addScriptTag({ content: axeSource });
    return (checks[0] === 'axe' ? await runAxe(page) : await look(page, checks, theme)).map((item) => item.rule);
  };
  for (const [rule, html, checks, look] of cases) {
    if (!(await read(html, checks, look)).includes(rule)) throw new Error(`Denetçi "${rule}" örneğini yakalamadı${look ? ` (${look.brand}, ${look.theme})` : ''}.`);
    const noise = (await read(good, checks, look)).filter((found) => found === rule);
    if (noise.length) throw new Error(`Denetçi sağlam örnekte "${rule}" gördü.`);
  }
  await context.close();
  console.log(`Denetçi ${cases.length} bozuk örneğin hepsini yakaladı, sağlam örneğe dokunmadı.`);
}

const engine = options.browser as 'chromium' | 'firefox' | 'webkit';
const browser = await playwright[engine].launch(engine === 'chromium' ? chromiumOptions : {});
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

if (enlarged.asked > 0 && enlarged.grew === 0) problems.push({ story: 'denetçi', rule: 'yazı', where: '%200', detail: `${enlarged.asked} hikâyenin hiçbirinde yazı büyümedi: önizleme yazı boyunu dinlemiyor, sunucuyu yeniden başlat` });

const lines = new Map<string, string[]>();
for (const { story, rule, where, detail } of problems) {
  const key = `${story}  ${rule}  ${detail}`;
  lines.set(key, [...(lines.get(key) ?? []), where]);
}
for (const [line, where] of [...lines].sort()) console.log(`✗ ${line}  [${[...new Set(where)].filter(Boolean).join(', ')}]`);
console.log(`${stories.length} hikâye denetlendi, ${new Set(problems.map((p) => p.story)).size} hikâyede ${lines.size} sorun.`);
if (options.json) writeFileSync(options.json, JSON.stringify({ stories: stories.length, problems }, null, 1));
process.exitCode = problems.length ? 1 : 0;
