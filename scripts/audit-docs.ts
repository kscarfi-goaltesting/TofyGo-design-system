// Storybook'un belge sayfalarını derlenmiş sitede denetler: hata, kırık bağlantı ve dosya, axe (açık, koyu), taşma (320-1920 px ve %200 yazı).
// Bağlantının ucundaki yere de bakılır: `#kod` o sayfada var mı, `#fill.primary.default` bir token mı, `#Button` haritada mı?
// Prop açıklaması adını tekrar ediyorsa o da sorundur: `align`, "Yazının hizası." okura bir şey söylemez.
// Okunan ad kurulan paketin adıdır. Kod satırı kesilmez, buton yazısı kelimenin ortasından bölünmez.
// Sayfanın başlığı da kesilmez ve kelimesi bölünmez.
// Örneğin içindeki parça çizgiye inmez. Örnek ekranda numarayı ekrana adını veren parça alır.
// Tek bakışta ve Parçaları çizimlerinde parça hücresinden taşmaz, yazı kesilmez, odak halkası bütündür, numaralar görünür.
// "Doğru" çizimin yazısı da kesilmez.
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
import { settled } from './lib/inspect.ts';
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
  // Kitap yalnızca tam site derlemesinde yanındadır: tek başına açılan Storybook'ta sayfanın kaynağına bakılır.
  const bookPage = new URL(address).pathname.match(/\/((?:bilesenler|temeller|ekranlar|baslangic|katki)(?:\/[\w-]+)?)\/$/)?.[1];
  if (bookPage && !base.endsWith('/storybook')) return ['.md', '/README.md'].some((end) => existsSync(join(root, 'kitap', bookPage + end))) ? null : `kitapta "${bookPage}" yok`;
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

/** Başlık sırası ve tek ana bölge. axe canlı örneğin içindeki başlıkları da saydığından sayfanın kendi başlıklarına burada bakılır. */
const headings = (page: Page) =>
  page.evaluate(() => {
    const own = [...document.querySelectorAll('.doc :is(h1, h2, h3, h4, h5, h6)')].filter((el) => !el.closest('.doc-live'));
    const level = (el: Element | undefined) => (el ? Number(el.tagName[1]) : 0);
    const jump = own.find((el, index) => level(el) > level(own[index - 1]) + 1);
    if (jump) return `başlık sırası atlıyor: ${jump.outerHTML.slice(0, 120)}`;
    if (own.filter((el) => level(el) === 1).length !== 1) return 'sayfada tek h1 yok';
    return document.querySelectorAll('main, [role=main]').length === 1 ? null : 'sayfada tek ana bölge (`main`) yok';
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

/** Belgenin stili canlı örneğin içine girmez. Sahnedeki `doc-…` sarmalının stili sızıntı değildir: sızan kural sahnenin dışına dayanır, tek başına duran kopyada tutmaz. */
const leaking = (page: Page) =>
  page.evaluate(() => {
    const stages = [...document.querySelectorAll('.doc-live')].map((live) => ({ live, copy: live.cloneNode(true) as Element }));
    const fromOutside = (selector: string) => stages.some(({ live, copy }) => live.querySelectorAll(selector).length > copy.querySelectorAll(selector).length);
    // Adında `.doc-live` ya da belgenin ölçü işareti geçen kural sahne için yazılmıştır.
    const meant = /\.doc-live|\[data-doc-|\[data-measuring/;
    const leaks = (group: { cssRules: CSSRuleList }): string[] =>
      [...group.cssRules].flatMap((rule) => {
        const inner = 'cssRules' in rule ? leaks(rule as CSSGroupingRule) : [];
        return rule instanceof CSSStyleRule && rule.selectorText.includes('.doc-') && !meant.test(rule.selectorText) && fromOutside(rule.selectorText) ? [rule.selectorText, ...inner] : inner;
      });
    return [...new Set([...document.styleSheets].flatMap(leaks))].map((selector) => `belgenin stili örneğin içine giriyor: ${selector.slice(0, 120)}`);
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

/** Butonda kelime ortasından bölünmez. Canlı örneğe telefon eninden başlayarak bakılır: daha darını ve büyük yazıyı `audit.ts` hikâyede ölçer. Yanlış örnek bilerek bozuktur. */
const splitWords = (page: Page, examples: boolean) =>
  page.evaluate((skipped) => {
    const range = document.createRange();
    const split = new Set<string>();
    for (const label of document.querySelectorAll('.doc .ds-button__label')) {
      // Ölçü almak ya da yer tutmak için duran görünmez kopya okunmaz.
      if (label.closest(skipped) || !label.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const text = walker.currentNode as Text;
        for (const { 0: word, index } of text.data.matchAll(/[\p{L}\p{N}]{2,}/gu)) {
          range.setStart(text, index);
          range.setEnd(text, index + word.length);
          if (new Set([...range.getClientRects()].filter(({ width }) => width > 0).map(({ top }) => Math.round(top))).size > 1) split.add(word);
        }
      }
    }
    return split.size ? `butonda bölünen kelime: ${[...split].join(', ')}` : null;
  }, examples ? '[data-side="dont"]' : '.doc-live');

/** Başlığın şeridi taşanı keser ve sayfa yana kaymaz: taşma ölçümü onu görmez. Bu yüzden başlıktaki her kelimenin yerine tek tek bakılır. */
const heroWords = (page: Page) =>
  page.evaluate(() => {
    const hero = document.querySelector('.doc-hero');
    if (!hero) return null;
    const strip = hero.getBoundingClientRect();
    const range = document.createRange();
    const [split, cut] = [new Set<string>(), new Set<string>()];
    const walker = document.createTreeWalker(hero, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode as Text;
      if (text.parentElement?.closest('.ds-hidden') || !text.parentElement?.checkVisibility({ visibilityProperty: true })) continue;
      for (const { 0: word, index } of text.data.matchAll(/[\p{L}\p{N}]{2,}/gu)) {
        range.setStart(text, index);
        range.setEnd(text, index + word.length);
        const boxes = [...range.getClientRects()].filter(({ width }) => width > 0);
        if (text.parentElement.closest('h1') && new Set(boxes.map(({ top }) => Math.round(top))).size > 1) split.add(word);
        if (boxes.some(({ left, right }) => left < strip.left - 1 || right > strip.right + 1)) cut.add(word);
      }
    }
    return [split.size && `başlıkta bölünen kelime: ${[...split].join(', ')}`, cut.size && `başlıkta kesilen yazı: ${[...cut].join(', ')}`].filter(Boolean).join('; ') || null;
  });

/**
 * Tek bakışta, Parçaları ve Ölçüler çizimleri. Parça hücresinden taşmaz, yazısı kesilmez, başka yazının üstüne binmez, odak halkası bütündür.
 * Her numara görünür ya da çizimin yana kaydığı yazar; numara bileşenin üstüne binmez, çizgisi boşlukta bitmez.
 * Ölçü yalnızca görünen parçaya konur; ölçünün adı çizginin, boyanan payın ve bileşenin üstüne binmez.
 */
const drawings = (page: Page) =>
  page.evaluate(async () => {
    // Çizim yeni enini arar, bileşen o ene birkaç karede oturur: işaretler on beş kare kıpırdamadan bakılmaz.
    const marks = () => [document.documentElement.scrollHeight, ...[...document.querySelectorAll('.doc-anatomy__stage, .doc-measure__stage')].flatMap((stage) => [stage.clientWidth, ...[...stage.querySelectorAll('.doc-live > *, .doc-anatomy__number, .doc-measure__live, .doc-measure__body')].map((el) => el.getAttribute('style'))])].join();
    for (let [last, still, frames] = [marks(), 0, 0]; still < 15 && frames < 240; frames++) {
      await new Promise((done) => requestAnimationFrame(done));
      const now = marks();
      still = now === last ? still + 1 : 0;
      last = now;
    }
    interface Line { el: Element; text: string; box: DOMRect }
    const found: string[] = [];
    const nameOf = (el: Element) => `.${(el.getAttribute('class') ?? el.tagName.toLowerCase()).split(' ')[0]!}`;
    const seen = (el: Element) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    const clear = (color: string) => color === 'transparent' || /[,/] ?0\)$/.test(color);
    const filled = (el: Element) => {
      const { backgroundColor, borderTopWidth, borderTopColor, borderLeftWidth, borderLeftColor } = getComputedStyle(el);
      return el.matches('svg, img, textarea, input') || !clear(backgroundColor) || (parseFloat(borderTopWidth) > 0 && !clear(borderTopColor)) || (parseFloat(borderLeftWidth) > 0 && !clear(borderLeftColor));
    };
    /** Bileşenin görünen parçaları. Belgenin kendi kutuları (`doc-…`) sayılmaz. */
    const partsOf = (root: Element) => [...root.querySelectorAll('*:not([class^="doc-"])')].filter((el) => !el.closest('svg *, .ds-hidden') && filled(el) && seen(el));
    /** Kaplarının kestiği yer çıkınca kalan kısım. `slides`: kalanı kaydırınca gelir. `hidden`: yalnızca ekran okuyucu içindir. */
    const shownIn = (root: Element, el: Element, { left, right, top, bottom }: DOMRect) => {
      let [slides, hidden] = [false, false];
      for (let up: Element | null = el; up && up !== root.parentElement; up = up.parentElement) {
        // Karakterin sahnesinden yalnızca çizimin saydam payı taşar.
        const { overflowX, overflowY } = up.matches('.ds-character-stage') ? { overflowX: 'clip', overflowY: 'clip' } : getComputedStyle(up);
        const own = up.getBoundingClientRect();
        // Alttan kesilen parça (çubuğun arkasındaki karakter) kesildiği yerde biter; belgenin ölçüsüyle aynı (`shownOf`).
        const cut = Number(/^inset\((?:-?[\d.]+px ){2}([\d.]+)px/.exec(getComputedStyle(up).clipPath)?.[1] ?? 0);
        if (cut) bottom = Math.min(bottom, own.bottom - cut * (own.height / ((up as HTMLElement).offsetHeight || own.height)));
        if (overflowX === 'visible' && overflowY === 'visible') continue;
        if (overflowX !== 'visible') [left, right] = [Math.max(left, own.left), Math.min(right, own.right)];
        if (overflowY !== 'visible') [top, bottom] = [Math.max(top, own.top), Math.min(bottom, own.bottom)];
        hidden ||= own.width < 3 || own.height < 3;
        slides ||= (/auto|scroll/.test(overflowX) && up.scrollWidth > up.clientWidth + 1) || (/auto|scroll/.test(overflowY) && up.scrollHeight > up.clientHeight + 1);
      }
      return { left, right, top, bottom, slides, hidden };
    };
    /** Görünen yazılar, satır satır. */
    const linesOf = (root: Element) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const lines: Line[] = [];
      while (walker.nextNode()) {
        const el = walker.currentNode.parentElement!;
        const text = walker.currentNode.textContent!.trim().slice(0, 24);
        if (!text || el.closest('.ds-hidden, .doc-glance__probe') || !seen(el)) continue;
        const range = document.createRange();
        range.selectNodeContents(walker.currentNode);
        for (const box of range.getClientRects()) if (box.width > 2 && box.height > 2 && !shownIn(root, el, box).hidden) lines.push({ el, text, box });
      }
      return lines;
    };
    /** Pencerenin (`data-close`) boyu bilerek kısadır, eni değil. */
    const cut = (root: Element, lines: Line[]) => {
      for (const { el, text, box } of lines) {
        const { left, right, top, bottom, slides } = shownIn(root, el, box);
        const across = Math.max(left - box.left, box.right - right);
        const down = el.closest('.doc-state[data-close]') ? 0 : Math.max(top - box.top, box.bottom - bottom) - 6;
        if (!slides && Math.max(across, down) > 2) return `${Math.round(Math.max(across, down))} px kesik yazı: ${nameOf(el)} "${text}"`;
      }
      return null;
    };
    const overlap = (root: Element, lines: Line[]) => {
      const boxes = lines.map((line) => ({ ...line, at: shownIn(root, line.el, line.box) }));
      for (const [index, one] of boxes.entries())
        for (const other of boxes.slice(index + 1)) {
          if (one.el.contains(other.el) || other.el.contains(one.el)) continue;
          const across = Math.min(one.at.right, other.at.right) - Math.max(one.at.left, other.at.left);
          // Başlık yazısının kutusu satırından yüksektir: alt alta iki satırın kutuları birbirine biraz girer.
          if (across > 3 && Math.min(one.at.bottom, other.at.bottom) - Math.max(one.at.top, other.at.top) > Math.min(one.box.height, other.box.height) / 2) return `yazı yazının üstünde: "${one.text}" ve "${other.text}", ${Math.round(across)} px`;
        }
      return null;
    };
    const pen = document.createElement('canvas').getContext('2d')!;
    /** Alandaki yazının ya da örnek yazının kesilmeden durduğu en. */
    const neededBy = (field: HTMLInputElement) => {
      const { fontWeight, fontSize, fontFamily, paddingLeft, paddingRight } = getComputedStyle(field);
      pen.font = `${fontWeight} ${fontSize} ${fontFamily}`;
      return Math.round(pen.measureText(field.value || field.placeholder).width + parseFloat(paddingLeft) + parseFloat(paddingRight));
    };
    const say = (where: string, detail: string | null) => detail && found.push(`${where}: ${detail}`);

    for (const glance of document.querySelectorAll('.doc-glance')) {
      const copy = glance.querySelector('.doc-glance__probe');
      const loose = copy && [...partsOf(copy)][0];
      if (loose) say('Tek bakışta', `ölçülen kopyadan görünen parça: ${nameOf(loose)}`);
      say('Tek bakışta', overlap(glance, linesOf(glance)));
      const shapes = [...glance.querySelectorAll('.doc-glance__sizes > thead th:not(:first-child, .doc-glance__measure)')];
      if (shapes.length > 1 && shapes.some((name) => shownIn(glance, name, name.getBoundingClientRect()).hidden)) say('Tek bakışta', `yan yana duran biçimlerin adı görünmüyor: ${shapes.map(({ textContent }) => textContent).join(', ')}`);
      const card = glance.getBoundingClientRect();
      const cells = [...glance.querySelectorAll('.doc-glance__table > * > tr > *')].filter((cell) => seen(cell) && !shownIn(glance, cell, cell.getBoundingClientRect()).hidden).map((cell) => {
        const lines = linesOf(cell);
        const parts = [...lines, ...partsOf(cell).map((el) => ({ el, box: el.getBoundingClientRect() }))].map(({ el, box }) => ({ el, ...shownIn(cell, el, box) }));
        return { cell, lines, parts: parts.filter(({ left, right, top, bottom, hidden }) => !hidden && right - left > 1 && bottom - top > 1) };
      });
      for (const { cell, lines, parts } of cells) {
        say('Tek bakışta', cut(cell, lines));
        // Penceresi kısa olan bileşen (tablo, takvim) bütün eniyle durur, yoksa tanınmaz.
        const pane = cell.querySelector('.doc-state[data-close]');
        if (pane && pane.scrollWidth > pane.clientWidth + 1) say('Tek bakışta', `hücrede bileşenin bütün eni görünmüyor: ${pane.scrollWidth} yerine ${pane.clientWidth} px`);
        const out = parts.find(({ left, right, top, bottom }) => left < card.left || right > card.right || top < card.top || bottom > card.bottom);
        if (out) say('Tek bakışta', `karttan taşan parça: ${nameOf(out.el)}`);
        const others = cells.filter((other) => other.cell !== cell).flatMap((other) => other.parts);
        const on = (one: { left: number; right: number; top: number; bottom: number }) => others.find((other) => Math.min(one.right, other.right) - Math.max(one.left, other.left) > 2 && Math.min(one.bottom, other.bottom) - Math.max(one.top, other.top) > 2);
        const over = parts.find(on);
        if (over) say('Tek bakışta', `başka hücreye binen parça: ${nameOf(over.el)}`);
        // Yanında ya da altında yer varken hücre açılır: alandaki yazı kesilmez, içindeki şerit yana kaymaz.
        const tight = cell.clientWidth < cell.closest('table')!.clientWidth - 2;
        const field = tight && [...cell.querySelectorAll<HTMLInputElement>('input:is([type=text], [type=email], [type=search])')].map((el) => ({ el, needed: neededBy(el) })).find(({ el, needed }) => seen(el) && needed > el.clientWidth + 1);
        if (field) say('Tek bakışta', `alanda kesik yazı: "${field.el.value || field.el.placeholder}", ${field.needed} yerine ${field.el.clientWidth} px`);
        const strip = tight && [...cell.querySelectorAll('.doc-state:not([data-close]) .doc-live *')].find((el) => /auto|scroll/.test(getComputedStyle(el).overflowX) && el.scrollWidth > el.clientWidth + 1 && seen(el));
        if (strip) say('Tek bakışta', `dar hücrede yana kayan şerit: ${nameOf(strip)}, ${strip.scrollWidth} yerine ${strip.clientWidth} px`);
        // Halkanın çevresinde kesen bir kenar olmaz, halka komşusuna binmez.
        const focused = cell.querySelector('.doc-state [data-doc-state="focused"]');
        if (!focused || !seen(focused)) continue;
        const ringed = [...cell.querySelectorAll('.doc-state *')].find((el) => { const { outlineStyle, outlineWidth, outlineColor } = getComputedStyle(el); return outlineStyle !== 'none' && parseFloat(outlineWidth) > 0 && !clear(outlineColor) && seen(el); });
        if (!ringed) { say('Tek bakışta', `odak halkası görünmüyor: ${nameOf(focused)}`); continue; }
        const { outlineWidth, outlineOffset } = getComputedStyle(ringed);
        const by = parseFloat(outlineWidth) + parseFloat(outlineOffset);
        const { x, y, width, height } = ringed.getBoundingClientRect();
        const ring = new DOMRect(x - by, y - by, width + by * 2, height + by * 2);
        const { left, right, top, bottom } = shownIn(glance, ringed.parentElement!, ring);
        const lost = Math.max(left - ring.left, ring.right - right, top - ring.top, ring.bottom - bottom);
        if (lost > 0.5) say('Tek bakışta', `odak halkası ${Math.round(lost)} px kesik: ${nameOf(ringed)}`);
        const under = on(ring);
        if (under) say('Tek bakışta', `odak halkası başka hücreye biniyor: ${nameOf(under.el)}`);
      }
    }

    for (const anatomy of document.querySelectorAll('.doc-anatomy')) {
      const [stage, scroller] = [anatomy.querySelector('.doc-anatomy__stage')!, anatomy.querySelector('.doc-anatomy__scroll')!];
      const live = stage.querySelector('.doc-live');
      // Telefonun içi başka bir sayfadır, numaraları orada ölçülür.
      if (!live) continue;
      const lines = linesOf(live);
      say('Parçaları', cut(stage, lines));
      say('Parçaları', overlap(stage, lines));
      const numbers = [...stage.querySelectorAll('.doc-anatomy__number')];
      const listed = anatomy.querySelectorAll('.doc-anatomy__item').length;
      if (numbers.length !== listed) say('Parçaları', `listede ${listed} numara var, çizimde ${numbers.length}`);
      // Numara, ölçüldüğü anki parçayı değil sayfada duran parçayı gösterir: bileşen sonradan biçim değiştirdiyse çizim eskidir.
      const marked = [...stage.querySelectorAll('.doc-anatomy__part')];
      if (marked.length === listed)
        for (const [index, item] of anatomy.querySelectorAll('.doc-anatomy__item').entries()) {
          const selector = item.querySelector('.doc-anatomy__selector')!.textContent!.replace(/\.[a-z]+-/g, '.ds-');
          const own = [...live.querySelectorAll(selector), ...document.querySelectorAll(`body > :not(#storybook-root):not(#storybook-docs) ${selector}`)].find((el) => el.getClientRects().length > 0);
          if (!own) { say('Parçaları', `${index + 1} numaranın parçası çizimde yok: ${selector}`); continue; }
          const [now, then] = [shownIn(live, own, own.getBoundingClientRect()), marked[index]!.getBoundingClientRect()];
          const off = Math.round(Math.max(then.left - now.left, now.right - then.right, then.top - now.top, now.bottom - then.bottom));
          if (now.right > now.left && now.bottom > now.top && off > 6) say('Parçaları', `${index + 1} numara parçanın eski yerini gösteriyor, ${off} px uzakta: ${selector}`);
        }
      const [view, box] = [scroller.getBoundingClientRect(), stage.getBoundingClientRect()];
      const hint = scroller.scrollWidth > scroller.clientWidth + 1 && !!anatomy.querySelector('.doc-anatomy__hint');
      const far = numbers.filter((number) => { const at = number.getBoundingClientRect(); return !seen(number) || at.top < box.top - 1 || at.bottom > box.bottom + 1 || at.left < box.left - 1 || at.right > box.right + 1 || (!hint && (at.left < view.left - 1 || at.right > view.right + 1)); });
      if (far.length) say('Parçaları', `görünmeyen numara: ${far.map(({ textContent }) => textContent).join(', ')}`);
      const frames = [...stage.querySelectorAll('.doc-anatomy__part[data-group]')].map((el) => el.getBoundingClientRect());
      const drawn = [...lines, ...partsOf(live).map((el) => ({ el, box: el.getBoundingClientRect() }))].map(({ el, box: own }) => ({ el, ...shownIn(live, el, own) })).filter((own) => !own.hidden && own.right - own.left > 1 && own.bottom - own.top > 1);
      const out = drawn.find((own) => own.left < box.left - 1 || own.right > box.right + 1 || own.top < box.top - 1 || own.bottom > box.bottom + 1);
      if (out) say('Parçaları', `kutusundan taşan parça: ${nameOf(out.el)}`);
      const covered = numbers.filter((number) => { const at = number.getBoundingClientRect(); return drawn.some((own) => Math.min(at.right, own.right) - Math.max(at.left, own.left) > 3 && Math.min(at.bottom, own.bottom) - Math.max(at.top, own.top) > 3); });
      if (covered.length) say('Parçaları', `bileşenin üstüne binen numara: ${covered.map(({ textContent }) => textContent).join(', ')}`);
      for (const [index, line] of stage.querySelectorAll('.doc-anatomy__lines path:not([data-halo])').entries()) {
        const [x = 0, y = 0] = (line.getAttribute('d')!.split('L')[1] ?? '').split(' ').map(Number);
        const end = { x: box.left + stage.clientLeft + x, y: box.top + stage.clientTop + y };
        const gap = (own: { left: number; right: number; top: number; bottom: number }) => Math.hypot(Math.max(own.left - end.x, 0, end.x - own.right), Math.max(own.top - end.y, 0, end.y - own.bottom));
        const left = Math.min(...frames.map(gap), ...drawn.map(gap));
        if (left > 8) say('Parçaları', `${numbers[index]?.textContent} numaranın çizgisi boşlukta bitiyor, parçaya ${Math.round(left)} px kala`);
      }
    }

    interface Edges { left: number; right: number; top: number; bottom: number }
    const around = (boxes: Edges[]): Edges => ({ left: Math.min(...boxes.map((own) => own.left)), right: Math.max(...boxes.map((own) => own.right)), top: Math.min(...boxes.map((own) => own.top)), bottom: Math.max(...boxes.map((own) => own.bottom)) });
    const away = (own: Edges, from: Edges) => Math.round(Math.max(from.left - own.right, own.left - from.right, from.top - own.bottom, own.top - from.bottom));
    for (const measure of document.querySelectorAll('.doc-measure')) {
      const [stage, root] = [measure.querySelector('.doc-measure__stage')!.getBoundingClientRect(), measure.querySelector('[data-doc-measured]')];
      if (!root) continue;
      // İşaretler ölçüldüğü andaki bileşenindir: bileşen sonradan kayar ya da boy değiştirirse çizim eskidir.
      const [body, own] = [measure.querySelector('.doc-measure__body')!.getBoundingClientRect(), root.getBoundingClientRect()];
      const moved = Math.round(Math.max(Math.abs(own.x - body.x), Math.abs(own.y - body.y), Math.abs(own.width - body.width), Math.abs(own.height - body.height)));
      if (moved > 2) say('Ölçüler', `bileşen ölçüldüğü yerden ya da boydan ${moved} px uzakta`);
      const all = (selector: string) => [...measure.querySelectorAll(selector)].filter(seen);
      const [lines, areas, numbers] = ['.doc-measure__line path', '.doc-measure__strip, .doc-measure__frame', '.doc-measure__number'].map((selector) => all(selector).map((el) => el.getBoundingClientRect())) as [DOMRect[], DOMRect[], DOMRect[]];
      const [names, listed] = [all('.doc-measure__tag'), measure.querySelectorAll('.doc-measure__tag, .doc-measure__item').length];
      if (names.length + numbers.length !== listed) say('Ölçüler', `${listed} ölçüden ${names.length + numbers.length} tanesi çizimde`);
      const boxed = (elements: Element[]) => elements.map((el) => ({ el, box: el.getBoundingClientRect() }));
      const clipped = (parts: { el: Element; box: DOMRect }[]) => parts.map(({ el, box }) => shownIn(root, el, box)).filter((own) => !own.hidden && own.right - own.left > 1 && own.bottom - own.top > 1);
      const drawn = clipped([...linesOf(root), ...boxed(partsOf(root))]);
      // Zemini olmayan butonun kutusu da ölçülür.
      const reach = around([own, ...drawn, ...clipped(boxed([...root.querySelectorAll('button, a')].filter(seen)))]);
      const stray = Math.max(0, ...areas.map((area) => away(area, reach)));
      if (stray > 2) say('Ölçüler', `bileşenin ${stray} px dışında boyanan yer`);
      // Boyun ve enin çizgisi bileşenin hemen dışında durur.
      const lost = Math.max(0, ...lines.map((line) => away(line, around([reach, ...areas]))));
      if (lost > 24) say('Ölçüler', `bileşenin ${lost} px dışında duran çizgi`);
      const words = names.flatMap(linesOf);
      const hits = (box: DOMRect, by = 0) => (own: Edges) => Math.min(box.right, own.right + by) - Math.max(box.left, own.left - by) > 2 && Math.min(box.bottom, own.bottom + by) - Math.max(box.top, own.top - by) > 2;
      const under = words.find(({ box }) => lines.some(hits(box, 2)) || [...areas, ...drawn].some(hits(box)));
      if (under) say('Ölçüler', `çizginin, boyanan payın ya da bileşenin üstüne binen ad: "${under.text}"`);
      say('Ölçüler', overlap(measure, words));
      const out = [...words.map(({ box }) => box), ...numbers].filter((own) => own.left < stage.left || own.right > stage.right || own.top < stage.top || own.bottom > stage.bottom);
      if (out.length) say('Ölçüler', `sahneden taşan ${words.length ? 'ad' : 'numara'}: ${out.length}`);
    }

    // Doğru çizim yarım durmaz: açık panel dar kartta kesilmez. Yanlış örnek bilerek bozuk olabilir.
    for (const side of document.querySelectorAll('.doc-rule__side[data-side="do"]')) for (const live of side.querySelectorAll('.doc-live')) say('Doğru çizimi', cut(side, linesOf(live)));
    return [...new Set(found)];
  });
/** Çizim yeni enini birkaç denemede bulur: sorun görülürse yeniden bakılır. */
async function settledDrawings(page: Page): Promise<string[]> {
  let found = await drawings(page);
  for (let looked = 0; looked < 12 && found.length; looked++) {
    await page.waitForTimeout(500);
    found = await drawings(page);
  }
  return found;
}

/** Örnekte içi dolu bir kutu çizgiye inmez. Enini içeriğinden almayan parça (`container-type`), içeriği kadar yer tutan satırda böyle kapanır. */
const collapsed = (page: Page) =>
  page.evaluate(() => {
    const flat = [...document.querySelectorAll('.doc-live *')].filter((el) => el.clientWidth < 16 && getComputedStyle(el).containerType !== 'normal' && el.textContent?.trim() && !el.closest('.ds-hidden, [inert]') && el.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
    return flat.length ? `örnekte eni kapanan parça: ${[...new Set(flat.map((el) => `.${el.classList[0]}`))].join(', ')}` : null;
  });

const fits = async (page: Page, examples: boolean) => [await overflow(page), await cutCode(page), await splitWords(page, examples), await heroWords(page), examples ? await collapsed(page) : null];

/** "Parçaları göster": kutusu aynı olan iki addan özel olanı numara alır, bileşenin kendi çizdiği başlık ayrı numara almaz. */
const numbered: Record<string, { with: string; without: string[] }> = {
  'ekranlar-pasaport--belge': { with: 'StampPress', without: ['PassportPage', 'Heading'] },
  'ekranlar-sinif--belge': { with: 'ChildRow', without: ['ListItem'] },
  'ekranlar-sinif-formu--belge': { with: 'PageHeader', without: ['Heading'] },
};
async function misnumbered(page: Page, id: string) {
  const wanted = numbered[id];
  if (!wanted) return null;
  await page.getByRole('switch', { name: 'Parçaları göster' }).first().press('Space');
  const names = page.locator('.doc-parts__names').first().locator('a');
  await names.first().waitFor({ timeout: 20_000 });
  const read = async () => (await names.allTextContents()).map((name) => name.trim());
  const wrong = (seen: string[]) => !seen.includes(wanted.with) || wanted.without.some((name) => seen.includes(name));
  let seen = await read();
  for (let waited = 0; waited < 15 && wrong(seen); waited++) {
    await page.waitForTimeout(200);
    seen = await read();
  }
  return wrong(seen) ? `"Parçaları göster" ${wanted.with} demeli, ${wanted.without.join(' ve ')} dememeli: ${seen.join(', ')}` : null;
}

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
  // Çerçevedeki örnekler sonradan yüklenir ve sayfayı o zaman kaydırabilir: hepsi çizilene kadar beklenir, sonra yeniden bakılır.
  await page
    .waitForFunction(() => [...document.querySelectorAll('iframe')].every(({ contentDocument: inside }) => !inside || inside.URL === 'about:blank' || inside.querySelector('#storybook-root > *')), null, { timeout: 10_000 })
    .catch(() => {});
  await page.waitForTimeout(800);
  now = await read();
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
        for (const found of await settled(page, () => runAxe(page))) add('açık', found);
        add('', await headings(page));
        add('', await unset(page));
        add('', await localPaths(page));
        for (const found of await wording(page)) add('', found);
        add('', await bullets(page));
        for (const found of await leaking(page)) add('', found);
        add('', await detail(page));
        add('', await misnumbered(page, entry.id));
        const own = await page.evaluate(() => [...document.querySelectorAll('.doc-section[id]')].map(({ id }) => id));
        places.set(entry.id, new Set([...(places.get(entry.id) ?? []), ...own]));
        for (const href of new Set(await page.evaluate(() => [...document.querySelectorAll<HTMLAnchorElement>('.doc a[href]')].filter((link) => !link.closest('.doc-live')).map((link) => link.href)))) {
          const why = await broken(href, entry.id);
          if (why) add('', `kırık bağlantı ${href}: ${why}`);
        }
        // 980: 1280 px'lik pencerede Storybook'un menüsünün yanında sayfaya kalan en.
        for (const [size, scale] of [[320, 100], [390, 100], [600, 100], [840, 100], [980, 100], [1280, 100], [1920, 100], [390, 200], [1280, 200]] as const) {
          await page.setViewportSize({ width: size, height: 900 });
          await page.evaluate((percent) => { document.documentElement.style.fontSize = `${percent}%`; }, scale);
          await page.waitForTimeout(120);
          // Canlı örnekler ve çizimler kabını ölçüp yerleşir: sorun görülürse yeniden bakılır.
          const examples = size >= 390 && scale === 100;
          let unfit = await fits(page, examples);
          for (let looked = 0; looked < 6 && unfit.some(Boolean); looked++) {
            await page.waitForTimeout(500);
            unfit = await fits(page, examples);
          }
          for (const found of unfit) add(`${size}${scale === 200 ? ', yazı %200' : ''}`, found);
          if (scale === 100 && own.includes('parcalar')) for (const found of await settledDrawings(page)) add(String(size), found);
          if (scale === 100 && (size === 390 || size === 1280)) add(String(size), await underBar(page));
        }
        await page.evaluate(() => {
          document.documentElement.style.fontSize = '';
          (window as unknown as { __STORYBOOK_ADDONS_CHANNEL__: { emit(event: string, payload: unknown): void } }).__STORYBOOK_ADDONS_CHANNEL__.emit('updateGlobals', { globals: { theme: 'dark' } });
        });
        await page.waitForTimeout(700);
        // Tema değişince örnek yeniden kurulur, çizim baştan aranır.
        if (own.includes('parcalar')) for (const found of await settledDrawings(page)) add('koyu', found);
        for (const found of await settled(page, () => runAxe(page, true))) add('koyu', found);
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
