// Storybook'un belge sayfalarını derlenmiş sitede denetler: hata, kırık bağlantı ve dosya, axe (açık, koyu), taşma (320-1920 px ve %200 yazı).
// Bağlantının ucundaki yere de bakılır: `#kod` o sayfada var mı, `#fill.primary.default` bir token mı, `#Button` haritada mı?
// Prop açıklaması adını tekrar ediyorsa o da sorundur: `align`, "Yazının hizası." okura bir şey söylemez.
// Okunan ad kurulan paketin adıdır. Kod satırı kesilmez, buton yazısı kelimenin ortasından bölünmez.
// Örnekler sayfanın yapışkan çubuğunun altından geçer. Bölüm bağlantısıyla açılan sayfada canlı örnek aynı boydadır.
// Sayfadaki canlı örnekler `audit.ts` ile hikâye olarak denetlenir; burada atlanır, çünkü "yanlış" örnekler bilerek bozuktur.
//   node scripts/audit-docs.ts [kimlik…] --base http://127.0.0.1:6020/storybook [--jobs 4]
import { createRequire } from 'node:module';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { parseArgs } from 'node:util';
import type { Page } from 'playwright';
import { Graph } from '../apps/docs/src/doc/graph.ts';
import { readLinks } from '../apps/docs/src/doc/links.ts';
import { mapPage, tokensPage } from '../apps/docs/src/doc/urls.ts';
import { subjects } from '../apps/docs/src/pages/screen-reader.ts';
import { enMessages, trMessages } from '../packages/core/src/messages/all.ts';
import { readApi } from './lib/api.ts';
import { chromium, chromiumOptions } from './lib/browser.ts';
import { previewOf } from './lib/preview.ts';
import { branded, repository, root } from './lib/site.ts';

const require = createRequire(new URL('../packages/react/package.json', import.meta.url));
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const { values: options, positionals: wanted } = parseArgs({ allowPositionals: true, options: { base: { type: 'string' }, jobs: { type: 'string', default: '4' } } });
const base = await previewOf(false, options.base);
interface Entry { id: string; type: string; importPath: string }
const index = (await (await fetch(`${base}/index.json`)).json()) as { entries: Record<string, Entry> };
const pages = Object.values(index.entries).filter(({ type, id }) => type === 'docs' && (wanted.length === 0 || wanted.some((name) => id === name || id === `${name}--belge`)));
if (pages.length === 0) throw new Error(`Belge sayfası bulunamadı: ${wanted.join(', ')}`);

const problems = new Map<string, Set<string>>();
const files = new Map<string, Promise<boolean>>();
/** Sitedeki dosya bir kez sorulur. */
const reachable = (url: string) => files.get(url) ?? files.set(url, fetch(url, { method: 'HEAD' }).then((response) => response.ok, () => false)).get(url)!;

const tokens = JSON.parse(readFileSync(join(root, 'packages/tokens/dist/meta.json'), 'utf8')) as Parameters<typeof Graph.whole>[1];
const graph = Graph.whole(await readLinks(process.env.DS_BRAND), tokens);
/** Sayfaların içindeki yerler: token'lar ve harita adları koddan bilinir, bölümler sayfa açılınca okunur. */
const places = new Map<string, ReadonlySet<string>>([
  [tokensPage, new Set(tokens.map(({ id }) => id))],
  [mapPage, new Set(graph.nodes.map(({ id }) => id))],
]);
/** Bir bölüme giden bağlantılar. Gittiği sayfa henüz açılmamış olabilir, sona bırakılır. */
const pointed: { from: string; page: string; place: string }[] = [];

async function broken(href: string, from: string): Promise<string | null> {
  const { searchParams, hash } = new URL(href);
  const [address = ''] = href.split(/[?#]/);
  const page = searchParams.get('path')?.replace(/^\/(?:docs|story)\//, '');
  if (page) {
    if (!index.entries[page]) return `Storybook'ta "${page}" yok`;
    if (hash) pointed.push({ from, page, place: decodeURIComponent(hash.slice(1)) });
    return null;
  }
  const story = searchParams.get('id');
  if (story && href.startsWith(base)) return index.entries[story] ? null : `Storybook'ta "${story}" hikâyesi yok`;
  // Kaynak bağlantısı bu depodadır: dosya burada var mı?
  const source = address.match(/\/(?:blob|tree)\/main\/(.*)$/)?.[1];
  if (address.startsWith(repository) && source) return existsSync(join(root, decodeURIComponent(source))) ? null : `depoda "${source}" yok`;
  if (address.startsWith(new URL(base).origin)) return (await reachable(href.split('#')[0]!)) ? null : 'dosya açılmıyor';
  return null;
}

/** Prop adlarında geçen kelimelerin Türkçesi, kök hâliyle. */
const spoken: Record<string, string> = {
  action: 'iş yapılacak buton', align: 'hiza', caption: 'ad', children: 'içerik yazı öğe parça alan dizil kay', city: 'şehir', color: 'renk', columns: 'sütun sıra sol sağ', corner: 'köşe yuvarlak', days: 'gün',
  description: 'açıklama', detail: 'ayrıntı seçil', direction: 'yön dizil', disabled: 'kapalı', footer: 'alt', gap: 'boşluk ara parça öğe', header: 'üst', icon: 'ikon', items: 'öğe', justify: 'dağıl dizil yön', label: 'ad etiket yazı',
  letter: 'harf', list: 'liste sütun', loading: 'yükle', logo: 'logo marka', name: 'ad', open: 'açık', options: 'seçenek', orientation: 'yön kay', padding: 'iç boşluk çevre', page: 'sayfa', press: 'bas', copied: 'kopyala',
  rows: 'satır', scene: 'sahne marka çizim', selected: 'seçil', size: 'boy ölçü', slow: 'yavaş çal', stars: 'yıldız', status: 'durum', steps: 'adım sıra', tabs: 'sekme sıra', text: 'yazı metin', title: 'ad başlık', today: 'bugün', tone: 'renk zemin ton', value: 'değer', variant: 'görünüş çeşit', word: 'kelime marka çizim',
};
const small = new Set('bir ve ya da de mi mı mu mü tek kısa en bu o ile için olan çalışır görünür durur görünsün'.split(' '));
/** Adının çevirisinden ve sahibinden ("Raporun") başka bir şey söylemeyen açıklamalar. Örnek ya da değer veren açıklama zaten bir şey söylüyordur. */
function* repeats() {
  for (const { name: component, parts } of Object.values(readApi()))
    for (const { props } of parts)
      for (const { name: prop, text } of props) {
        if (/[`"\d]/.test(text)) continue;
        const own = (prop.match(/[A-Z]?[a-z]+/g) ?? []).flatMap((word) => spoken[word.toLowerCase()]?.split(' ') ?? []);
        const left = (text.toLocaleLowerCase('tr').match(/\p{L}+/gu) ?? []).filter((word) => !small.has(word) && !/[ıiuü]n$/.test(word) && !own.some((stem) => word.startsWith(stem)));
        if (own.length && !left.length) yield { component, prop, text };
      }
}

/** Ekran okuyucu listesinin beklediği söz örneğin kendi sözüdür. Örneğin yazısı dil değişince çevrilmez, değişen hazır sözler ve rol adlarıdır. */
function* misheard() {
  const parts = (text: string) => text.split(/[,.:]+(?:\s|$)/).map((part) => part.trim()).filter(Boolean);
  for (const { title, page, steps } of subjects) {
    const folder = join(root, 'apps/docs', dirname(index.entries[page]!.importPath));
    const example = readdirSync(folder).filter((file) => file.endsWith('.tsx')).map((file) => readFileSync(join(folder, file), 'utf8')).join('\n');
    for (const { does, hears } of steps) {
      const notes: string[] = [];
      const [english = [], turkish = []] = [enMessages, trMessages].map((messages) => parts(hears(messages, (en) => (notes.push(en), ''))));
      for (const part of new Set(notes.flatMap(parts))) if (/^[A-Z\d]/.test(part) && example.includes(part)) yield `${title}, "${does}": "${part}" örnekte iki dilde de böyle yazar, çevrilmez`;
      for (const part of english.filter((text) => turkish.includes(text))) if (!(part.match(/\p{L}{3,}/gu) ?? []).every((word) => example.includes(word))) yield `${title}, "${does}": örnekte "${part}" yok`;
    }
  }
}

/** Koyu temada yalnızca renk değişir: öbür kurallara açık temada bir kez bakılır. */
const runAxe = (page: Page, onlyColor = false) =>
  page.evaluate(async (onlyColor) => {
    const { violations } = await (window as unknown as { axe: typeof import('axe-core') }).axe.run(
      { include: ['.doc'], exclude: ['.doc-live', 'iframe'] },
      onlyColor ? { runOnly: { type: 'rule', values: ['color-contrast'] } } : { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'], rules: { region: { enabled: false }, 'heading-order': { enabled: false } } },
    );
    return violations.map((v) => `axe:${v.id}  ${v.help}: ${v.nodes.slice(0, 2).map((node) => `${node.html.slice(0, 120)}${node.any[0]?.message ? ` (${node.any[0].message.slice(0, 120)})` : ''}`).join(' | ')}`);
  }, onlyColor);

/** Başlık sırası. axe canlı örneğin içindeki başlıkları da saydığından sayfanın kendi başlıklarına burada bakılır. */
const headings = (page: Page) =>
  page.evaluate(() => {
    const own = [...document.querySelectorAll('.doc :is(h1, h2, h3, h4, h5, h6)')].filter((el) => !el.closest('.doc-live'));
    const level = (el: Element | undefined) => (el ? Number(el.tagName[1]) : 0);
    const jump = own.find((el, index) => level(el) > level(own[index - 1]) + 1);
    if (jump) return `başlık sırası atlıyor: ${jump.outerHTML.slice(0, 120)}`;
    return own.filter((el) => level(el) === 1).length === 1 ? null : 'sayfada tek h1 yok';
  });

/** Prop panelinde her satırın bir seçilisi olmalı: örneğin o an neyle çizildiği panelden okunur. */
const unset = (page: Page) =>
  page.evaluate(() => {
    const rows = [...document.querySelectorAll('.doc-play__props [role="radiogroup"], .doc-play__props .ds-option-value')];
    const empty = rows.filter((row) => (row.matches('[role="radiogroup"]') ? !row.querySelector('input:checked, [aria-checked="true"]') : row.hasAttribute('data-empty')));
    const nameOf = (row: Element) => row.closest('.ds-field')?.querySelector('.ds-field__label')?.textContent ?? row.outerHTML.slice(0, 80);
    return empty.length ? `panelde seçilisi olmayan satır: ${empty.map(nameOf).join(', ')}` : null;
  });

/** Kopyalanan kod başka bir bilgisayarda da çalışır: içinde bu bilgisayarın dosya yolu ya da paketin iç klasörü olmaz. Klasörsüz `file:///ad.csv` telefonun seçicisinin verdiği örnek adrestir. */
const localPaths = (page: Page) =>
  page.evaluate(() => {
    const codes = [...document.querySelectorAll('.doc :is(pre, [data-code])')].map((el) => el.textContent);
    const found = codes.flatMap((code) => [...(code.match(/(?:file:\/\/\/?[^\s/'"`]+\/|\/@fs\/|(?<![\w.])\/(?:home|Users|root|tmp)\/|\b[A-Z]:\\)[^\s'"`]*/g) ?? []), ...[...code.matchAll(/\bfrom '((?:\.\.\/|\/|packages\/|apps\/|brands\/)[^']*)'/g)].map(([, path]) => path!)]);
    return found.length ? `kodda dosya yolu: ${[...new Set(found)].slice(0, 3).join(', ')}` : null;
  });

/** Sayfanın okunan ve ekran okuyucunun duyduğu yazıları. Canlı örneğin sözü bileşenindir, sayılmaz. */
const texts = (page: Page) =>
  page.evaluate(() => {
    const own = (el: Element | null) => !el?.closest('script, style, .doc-live');
    const found = [...document.querySelectorAll('.doc [aria-label]')].filter(own).map((el) => ({ text: el.getAttribute('aria-label')!, code: false }));
    const walker = document.createTreeWalker(document.querySelector('.doc')!, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const { parentElement: el, textContent: text } = walker.currentNode;
      if (own(el)) found.push({ text: text!, code: Boolean(el?.closest('pre, code')) });
    }
    return found;
  });

/** Okunan ad kurulan pakette çalışır: `--ds-…` ve `.ds-…` yalnızca bu depodadır. Düz yazıdaki kod sözünün ters tırnağı da kalmaz. */
async function wording(page: Page) {
  const all = await texts(page);
  const neutral = new Set(all.flatMap(({ text }) => text.split(/\s+/)).filter((word) => branded(word) !== word));
  const raw = all.find(({ text, code }) => !code && text.includes('`'));
  return [neutral.size ? `pakette olmayan ad: ${[...neutral].slice(0, 3).join(', ')}` : null, raw ? `ham ters tırnak: "${raw.text.trim().slice(0, 80)}"` : null];
}

/** Belgenin çizdiği listede (`doc-…`) tarayıcının noktası kalmaz. `doc-list` noktalı yazı listesidir. */
const bullets = (page: Page) =>
  page.evaluate(() => {
    const left = [...document.querySelectorAll('.doc :is(ul, ol)[class^="doc-"]:not(.doc-list)')].filter((list) => getComputedStyle(list).listStyleType !== 'none');
    return left.length ? `listede tarayıcının noktası kaldı: ${[...new Set(left.map(({ className }) => className))].join(', ')}` : null;
  });

/** Dokunulan ikonun ayrıntısı okurun baktığı yerde açılır, listenin başında değil. */
async function detail(page: Page) {
  const tile = page.locator('.doc-finder .doc-icon').last();
  if (!(await tile.count())) return null;
  await tile.click();
  return page.evaluate(() => {
    const box = document.querySelector('.doc-icon-detail')?.getBoundingClientRect();
    return box && box.top >= 0 && box.bottom <= innerHeight ? null : `dokunulan ikonun ayrıntısı ekranda değil: ${box ? `${Math.round(box.top)} px` : 'yok'}`;
  });
}

/** Sayfa açılırken bir örnek odağı almamalı, açık bir katman da sayfayı kapatmamalı. */
const opening = (page: Page) =>
  page.evaluate(() => {
    if (document.querySelector('.doc')?.closest('[inert], [aria-hidden="true"]')) return 'açılan bir katman sayfayı kapatıyor';
    const held = document.activeElement;
    return held && held !== document.body ? `sayfa açılınca odağı bir örnek aldı: ${held.outerHTML.slice(0, 120)}` : null;
  });

const overflow = (page: Page) =>
  page.evaluate(() => {
    const room = document.documentElement.clientWidth;
    const extra = document.documentElement.scrollWidth - room;
    if (extra <= 0) return null;
    const out = (el: Element) => el.getBoundingClientRect().right > room + 1;
    const scrolls = (el: Element | null): boolean => !!el && (/auto|scroll|hidden|clip/.test(getComputedStyle(el).overflowX) || scrolls(el.parentElement));
    // Taşan zincirin en dıştaki halkası: kabı sığan ama kendisi sığmayan öğe. Kendi içinde kayan kutunun içi sayılmaz.
    const wide = [...document.querySelectorAll('.doc *')].filter((el) => out(el) && !out(el.parentElement!) && !scrolls(el.parentElement) && !el.parentElement!.closest('svg')).slice(0, 3);
    return `yana ${extra} px taşıyor: ${wide.map((el) => `${el.tagName.toLowerCase()}.${el.getAttribute('class') ?? ''} "${el.textContent.trim().slice(0, 40)}"`).join(' | ')}`;
  });

/** Kod kutusunda uzun satır alta iner, kenarda kesilmez. */
const cutCode = (page: Page) =>
  page.evaluate(() => {
    const cut = [...document.querySelectorAll('.doc pre')].filter((code) => !code.closest('.doc-live') && code.scrollWidth > code.clientWidth + 1);
    return cut.length ? `${cut.length} kod kutusunda satır kesiliyor: "${cut[0]!.textContent.trim().slice(0, 60)}"` : null;
  });

/** Butonda kelime ortasından bölünmez. Yanlış örnek bilerek bozuktur, ona bakılmaz. */
const splitWords = (page: Page) =>
  page.evaluate(() => {
    const range = document.createRange();
    const split = new Set<string>();
    for (const label of document.querySelectorAll('.doc .ds-button__label')) {
      if (label.closest('[data-side="dont"]')) continue;
      const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const text = walker.currentNode as Text;
        for (const { 0: word, index } of text.data.matchAll(/[\p{L}\p{N}]+/gu)) {
          range.setStart(text, index);
          range.setEnd(text, index + word.length);
          if (new Set([...range.getClientRects()].map(({ top }) => Math.round(top))).size > 1) split.add(word);
        }
      }
    }
    return split.size ? `butonda bölünen kelime: ${[...split].join(', ')}` : null;
  });
const fits = async (page: Page) => [await overflow(page), await cutCode(page), await splitWords(page)];

/** Sayfanın yapışkan çubuğu her örneğin üstünde kalır: örneklerin başı, ortası ve sonu çubuğun altından geçirilir. */
const underBar = (page: Page) =>
  page.evaluate(async () => {
    const drawn = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    const over = new Set<string>();
    for (const live of document.querySelectorAll<HTMLElement>('.doc-live')) {
      if (!live.checkVisibility()) continue;
      for (const part of [0, 0.5, 1]) {
        const { top, height } = live.getBoundingClientRect();
        // Çubuk her seferinde yeniden bulunur: sayfa yerleşirken yeniden çizilebilir.
        const bar = () => document.querySelector('.doc-contents')?.getBoundingClientRect();
        scrollBy({ top: top + part * height - (bar()?.height ?? 0) / 2, behavior: 'instant' });
        await drawn();
        const box = bar();
        if (!box || box.top > 1) continue;
        for (let x = 12; x < innerWidth; x += 48) {
          const top = document.elementFromPoint(x, box.top + box.height / 2);
          if (top?.closest('.doc-live')) over.add(top.closest('[class^="ds-"]')?.classList[0] ?? top.tagName);
        }
      }
    }
    scrollTo({ top: 0, behavior: 'instant' });
    return over.size ? `örnek sayfanın çubuğunun üstüne çıkıyor: ${[...over].slice(0, 3).join(', ')}` : null;
  });

/** Canlı örneğin boyu. Açık katman boyu geçici büyütebilir; karşılaştırma bu yüzden tek yönlüdür. */
const liveHeight = (page: Page) => page.evaluate(() => Math.round(document.querySelector('#ornek .doc-live')?.getBoundingClientRect().height ?? 0));
/** Kod bölümünün bağlantısıyla açılan sayfa: canlı örnek uzamaz, okur bölümün başındadır. */
async function linked(page: Page, address: string, height: number) {
  await page.goto('about:blank');
  await page.goto(`${address}#kod`, { waitUntil: 'load' });
  await page.locator('#kod').waitFor({ timeout: 30_000 });
  const read = async () => ({ height: await liveHeight(page), top: await page.evaluate(() => document.querySelector('#kod')!.getBoundingClientRect().top) });
  let now = await read();
  for (let waited = 0; waited < 15 && (now.height > height + 1 || now.top < 0 || now.top > 200); waited++) {
    await page.waitForTimeout(200);
    now = await read();
  }
  if (now.height > height + 1) return `"#kod" bağlantısıyla açılınca canlı örnek ${now.height} px, bağlantısız ${height} px`;
  return now.top < 0 || now.top > 200 ? `"#kod" bağlantısı bölümün başına inmedi: ${Math.round(now.top)} px` : null;
}

const browser = await chromium.launch(chromiumOptions);
const queue = [...pages];
await Promise.all(
  Array.from({ length: Math.min(Number(options.jobs), pages.length) }, async () => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await context.addInitScript({ content: axeSource });
    // Playwright'ın her `evaluate` çağrısı sayfada kullanıcı dokunuşu sayılır; belge odağı buna göre bırakır ya da korur.
    await context.addInitScript(() => Object.defineProperty(Navigator.prototype, 'userActivation', { get: () => undefined }));
    for (let entry = queue.shift(); entry; entry = queue.shift()) {
      const page = await context.newPage();
      const add = (where: string, detail: string | null) => detail && problems.set(`${entry!.id}  ${detail}`, (problems.get(`${entry!.id}  ${detail}`) ?? new Set()).add(where));
      page.on('pageerror', (error) => add('', `hata: ${error.message.slice(0, 300)}`));
      page.on('console', (message) => message.type() === 'error' && add('', `konsol: ${message.text().slice(0, 300)}`));
      page.on('response', (response) => response.status() >= 400 && add('', `${response.status()} ${response.url()}`));
      await page.setViewportSize({ width: 1280, height: 900 });
      const address = `${base}/iframe.html?viewMode=docs&id=${entry.id}&globals=theme:light`;
      await page.goto(address, { waitUntil: 'load' });
      if (!(await page.waitForSelector('.doc h1', { timeout: 30_000 }).catch(() => null))) add('', 'sayfa çizilmedi');
      else {
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((resolve) => setTimeout(resolve, 700));
        });
        add('', await opening(page));
        const height = await liveHeight(page);
        for (const found of await runAxe(page)) add('açık', found);
        add('', await headings(page));
        add('', await unset(page));
        add('', await localPaths(page));
        for (const found of await wording(page)) add('', found);
        add('', await bullets(page));
        add('', await detail(page));
        const own = await page.evaluate(() => [...document.querySelectorAll('.doc-section[id]')].map(({ id }) => id));
        places.set(entry.id, new Set([...(places.get(entry.id) ?? []), ...own]));
        for (const href of new Set(await page.evaluate(() => [...document.querySelectorAll<HTMLAnchorElement>('.doc a[href]')].filter((link) => !link.closest('.doc-live')).map((link) => link.href)))) {
          const why = await broken(href, entry.id);
          if (why) add('', `kırık bağlantı ${href}: ${why}`);
        }
        for (const [size, scale] of [[320, 100], [390, 100], [600, 100], [840, 100], [1280, 100], [1920, 100], [390, 200], [1280, 200]] as const) {
          await page.setViewportSize({ width: size, height: 900 });
          await page.evaluate((percent) => { document.documentElement.style.fontSize = `${percent}%`; }, scale);
          await page.waitForTimeout(120);
          // Canlı örnekler kabını ölçüp yerleşir: sorun görülürse bir kez daha bakılır.
          if ((await fits(page)).some(Boolean)) await page.waitForTimeout(500);
          for (const found of await fits(page)) add(`${size}${scale === 200 ? ', yazı %200' : ''}`, found);
          if (scale === 100 && (size === 390 || size === 1280)) add(String(size), await underBar(page));
        }
        await page.evaluate(() => {
          document.documentElement.style.fontSize = '';
          (window as unknown as { __STORYBOOK_ADDONS_CHANNEL__: { emit(event: string, payload: unknown): void } }).__STORYBOOK_ADDONS_CHANNEL__.emit('updateGlobals', { globals: { theme: 'dark' } });
        });
        await page.waitForTimeout(700);
        for (const found of await runAxe(page, true)) add('koyu', found);
        if (own.includes('kod') && height) {
          await page.setViewportSize({ width: 1280, height: 900 });
          add('', await linked(page, address, height));
        }
      }
      await page.close();
    }
    await context.close();
  }),
);
await browser.close();
for (const { from, page, place } of pointed) if (places.has(page) && !places.get(page)!.has(place)) problems.set(`${from}  kırık bağlantı: "${page}" sayfasında "${place}" yok`, new Set());
if (!wanted.length) for (const { component, prop, text } of repeats()) problems.set(`${component}  \`${prop}\` açıklaması adını tekrar ediyor: "${text}"`, new Set());
const checklist = 'temel-ekran-okuyucu--belge';
if (pages.some(({ id }) => id === checklist)) for (const found of misheard()) problems.set(`${checklist}  ${found}`, new Set());
for (const [line, where] of [...problems].sort()) console.log(`✗ ${line}  [${[...where].filter(Boolean).join(', ')}]`);
console.log(`${pages.length} belge sayfası denetlendi, ${new Set([...problems.keys()].map((key) => key.split('  ')[0])).size} sayfada ${problems.size} sorun.`);
process.exitCode = problems.size ? 1 : 0;
