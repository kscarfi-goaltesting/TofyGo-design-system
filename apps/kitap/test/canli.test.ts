import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { brand } from '@ds/brand';
import { neutralWith } from '../../../packages/brand/src/branded.ts';
import { bookPath, bookRoot } from '../../docs/src/doc/urls.ts';
import { scoped } from '../src/canli/atolye/markalar.ts';
import { bench, tallText } from '../src/canli/atolye/tezgah.ts';
import { brandFacts } from '../src/canli/atolye/veri.ts';
import { answered } from '../src/canli/cevaplar/bolum.ts';
import { choices } from '../src/canli/cevaplar/veri.ts';
import { atelierPath, storybookPages, twinPath } from '../src/canli/es.ts';
import { stops } from '../src/canli/kurulum/adimlar.ts';
import { newLines, screenModules, versionsIn } from '../src/canli/kurulum/kod.ts';
import { barred, withPhone, wordsOf } from '../src/canli/kurulum/sayfa.ts';
import { reachable } from '../src/canli/paket.ts';
import { read } from '../src/kitap.ts';
import { render } from '../src/markdown.ts';

const root = new URL('../../../', import.meta.url).pathname;
/** `@tofygo/react` → `@ds/react`: markasız kaynakla karşılaştırmak için. */
const neutral = neutralWith(brand);
const { pages, byPath } = read();
const page = (path: string) => byPath.get(path)!;
const draw = (path: string) => render(page(path), byPath, '../'.repeat(page(path).slug.split('/').length - 1)).html;
const count = (text: string, part: RegExp) => [...text.matchAll(part)].length;

// ─── Kitap, Atölye ─────────────────────────────────────────────────
test('eşlik iki yönde de aynıdır: kitaptan atölyeye, oradan aynı sayfaya dönülür', () => {
  for (const id of storybookPages) {
    const book = bookPath(id);
    if (book === null) continue;
    assert.ok(pages.some(({ slug }) => slug === book), `${id}: kitapta ${book} sayfası yok`);
    assert.equal(twinPath(book), `storybook/?path=/docs/${id}`);
  }
  for (const { slug } of pages.filter(({ path }) => /^bilesenler\/(?!README|grup-|dizin)/.test(path))) assert.ok(twinPath(slug), `${slug}: Storybook'ta eşi yok`);
  assert.equal(twinPath('metin/'), undefined, 'eşi olmayan sayfa uydurma adres almaz');
});
test('birebir eşi olmayan sayfa en yakın atölye sayfasını açar', () => {
  const opened = (slug: string) => /path=\/docs\/(.+)$/.exec(atelierPath(pages.find((one) => one.slug === slug)!, pages))?.[1];
  assert.deepEqual(['hareket/', 'metin/', 'metin/cocuk/', 'temeller/', 'ekranlar/', 'baslangic/ilk-ekran/', 'baslangic/ses-ve-video/'].map(opened), ['temel-hareket--belge', 'temel-dil--belge', 'temel-dil--belge', 'temel-ilkeler--belge', 'ekranlar-karsilama--belge', 'ekranlar-soru--belge', 'temel-ses--belge']);
  for (const { slug, path } of pages.filter(({ path }) => path.startsWith('bilesenler/grup-'))) {
    const id = opened(slug)?.replace('--belge', '');
    assert.equal(pages.find((one) => one.path === `bilesenler/${id}.md`)?.parent, path, `${slug}: kendi bölümünden bir bileşen açmalı`);
  }
  // Köke yalnızca Storybook'ta karşılığı hiç olmayan sayfa gider.
  assert.deepEqual(pages.filter(({ slug }) => !opened(slug)).map(({ slug }) => slug), ['', 'baslangic/kurulum/', 'baslangic/kancalar/', 'baslangic/sik-sorulanlar/', 'yapay-zeka/', 'surumler/']);
  for (const { slug } of pages) if (opened(slug)) assert.ok(storybookPages.includes(opened(slug)!), `${slug}: Storybook'ta ${opened(slug)} yok`);
});
test('Storybook kitabın kökünü kendi adresinden bulur, öbür markanın Storybook’unda da', () => {
  for (const from of ['storybook/', 'storybook/index.html', 'native/', 'marka/kerte/storybook/', 'marka/kerte/native/']) assert.equal(bookRoot(`/site/${from}`, 'https://yayin'), '/site/');
  // Tek başına açılan Storybook: yanında kitap yoktur.
  for (const from of ['/', '/index.html', '/iframe.html']) assert.equal(bookRoot(from, 'https://yayin'), 'https://yayin/');
});

// ─── Kendiniz deneyin ──────────────────────────────────────────────
const home = draw('README.md');
const benchFor = (own: string, ids?: string[]) => bench(home, brandFacts(own, ids), { sheet: 'kartlar.css', script: 'atolye.js' });
test('altı kart da betik yokken bağlantıdır: Storybook’a çağırır, olmayan parçaya “basın” demez, boş sahnesi görünmez', () => {
  const list = /<ul class="tezgah".*?<\/ul>/s.exec(benchFor('tofygo'))![0];
  // Parçanın sözü saklı gelir, parçayla birlikte açılır (`kartlar.tsx`). Virgülden sonrası telefonda görünmez: ilk yarısı tek başına da bir cümledir.
  const cards = [...list.matchAll(/<li class="alet"><h3><a href="[^"]*storybook\/\?path=\/docs\/([\w-]+)" data-disari>[^<]+<svg.*?<\/a><\/h3><p>Storybook’ta deneyin\.<\/p><p hidden>[^<,]{1,18}(?:<span>, [^<]+<\/span>)?\.<\/p><div class="alet__sahne yalniz-js"/gs)].map(([, id]) => id!);
  assert.deepEqual(cards.map((id) => id.replace(/^temel-|--belge$/g, '')), ['ses', 'markalar', 'tokenlar', 'harita', 'ikonlar', 'koyu-mod']);
  for (const id of cards) assert.ok(storybookPages.includes(id), `${id}: Storybook'ta böyle bir sayfa yok`);
});
test('sesi olmayan markada Ses kartı çıkmaz', () => {
  assert.equal(brandFacts('kerte').sounds, false);
  const list = benchFor('kerte');
  assert.ok(!list.includes('data-alet="ses"'));
  assert.equal(count(list, /class="alet"/g), 5);
});
test('tek marka derlenmişse Markalar kartında öbür markalar yoktur, söz de onları vaat etmez', () => {
  assert.deepEqual(brandFacts('tofygo', ['tofygo']).brands, [{ id: 'tofygo', name: 'TofyGo' }]);
  // Listede olup paketi derlenmemiş marka da karta girmez.
  assert.equal(brandFacts('tofygo', ['tofygo', 'derlenmemis-marka']).brands.length, 1);
  assert.match(benchFor('tofygo', ['tofygo']), /<p hidden>TofyGo butonu böyle görünür\.<\/p>/);
});
test('dar sahnenin sınırı betikte ve stilde aynıdır', () => {
  const own = (name: string) => readFileSync(new URL(`../src/canli/atolye/${name}`, import.meta.url), 'utf8');
  assert.equal(/clientWidth < (\d+) \*/.exec(own('kartlar.tsx'))![1], /@container sahne \(width < (\d+)rem\)/.exec(own('kartlar.css'))![1]);
});
test('ana sayfanın bölüm kartlarında tek Tofy vardır: Metin kartında, balonun altında, saydam payı bilinir', () => {
  const cards = [.../<h2 id="bolumler".*?<ul class="kartlar">(.*?)<\/ul>/s.exec(tallText(home, ''))![1]!.matchAll(/<a class="kart"[^>]* href="([^"]+)">(.*?)<\/a>/gs)].map(([, to, inside]) => ({ to: to!, inside: inside! }));
  assert.equal(cards.length, 6);
  assert.deepEqual(cards.filter(({ inside }) => inside.includes('gorsel/tofy/')).map(({ to }) => to), ['metin/']);
  const { inside } = cards.find(({ to }) => to === 'metin/')!;
  // Küçük çiftin resmi kalmaz: her ende aynı düzen, balon üstte.
  assert.equal(count(inside, /<img /g), 1);
  assert.match(inside, /<span class="kart__soz" style="--_pay-ust: 0\.\d+; --_pay-alt: 0\.\d+; --_pay-bas: 0\.\d+" aria-hidden="true"><span lang="en">[^<]+<\/span><img /);
});
test('öbür markanın token’ları kendi kutusunun dışına çıkmaz', () => {
  const css = scoped(":root{--a:1}[data-theme='dark']{--a:2}@media (width>1px){:root:not([data-motion=full]){--a:3}}", 'kerte');
  assert.equal(css, "[data-marka='kerte']{--a:1}[data-marka='kerte'] [data-theme='dark']{--a:2}@media (width>1px){[data-marka='kerte']:not([data-motion=full]){--a:3}}");
});
test('stil süzgeci yalnızca kodda adı geçen sınıfın kuralını tutar', () => {
  const used = new Set(['ds-button', 'ds-icon']);
  for (const selector of ['.ds-button', '.ds-button > .ds-icon', '.ds-button:not(.ds-card)', ':is(.ds-card, .ds-icon)', '[data-theme]', '.ds-button:has(.ds-icon)']) assert.ok(reachable(selector, used), selector);
  for (const selector of ['.ds-card', '.ds-button .ds-card', ':is(.ds-card, .ds-list)', '.ds-button:has(.ds-card)', '.ds-button-group']) assert.ok(!reachable(selector, used), selector);
});

// ─── 30 dakikada soru ekranı ───────────────────────────────────────
const first = page('baslangic/ilk-ekran.md');
const versions = versionsIn(first.source);
const steps = versions.filter(({ whole }) => !whole);
test('dördüncü adımın kodu, sekmedeki tam kod ve Storybook’ta oynanan dosya aynı ekrandır', () => {
  const recipe = (side: string) => readFileSync(`${root}apps/docs/src/recipes/soru/${side}.tsx`, 'utf8').trim();
  assert.deepEqual(versions.filter(({ whole }) => whole).map(({ code }) => neutral(code)), [recipe('web'), recipe('native')]);
  const questions = steps[0]!.code.replaceAll('export const', 'const');
  assert.equal(neutral(steps[3]!.code).replace("import { options, questions } from './questions';\n", `\n${questions}\n`), recipe('web'));
});
test('telefonun durakları sayfadaki başlıklar ve kodlardır', () => {
  const html = draw('baslangic/ilk-ekran.md');
  for (const { heading } of stops.slice(1)) assert.ok(html.includes(`id="${heading}"`), `${heading}: sayfada böyle bir başlık yok`);
  const screens = Object.keys(screenModules(versions)).filter((name) => name.startsWith('ekran-'));
  assert.deepEqual([...new Set(stops.map(({ screen }) => screen))].sort(), [0, ...screens.map((_, at) => at + 1)]);
  for (const { picture } of stops) if (picture) assert.ok(html.includes(`ilk-ekran-${picture.name}.png`), `${picture.name}: "Şimdi böyle" resmi sayfada yok`);
  assert.deepEqual(wordsOf(html).slice(0, 3), ['Sonunda bu ekran olacak.', '1. adım: ekran henüz boş.', '2. adım: ilerleme, soru ve üç şık geldi.']);
});
test('sorularını yandaki dosyadan almayan ekran telefonda kurulmaz, derleme düşer', () => {
  assert.throws(() => screenModules([{ file: 'QuestionScreen.tsx', code: 'export default () => null;', whole: false }]), /questions/);
});
test('çubuk yalnızca o adımda gelen satırlardadır', () => {
  assert.deepEqual([...newLines('a\n  b\nc', 'a\nx\nb\nc\ny')], [1, 4], 'girintisi değişen satır yeni değildir');
  const html = barred(draw('baslangic/ilk-ekran.md'), versions);
  const boxes = [...html.matchAll(/<span class="kod__yeni">yeni<\/span>.*?<pre><code>(.*?)<\/code>/gs)].map(([, body]) => ({ all: count(body!, /class="satir"/g), fresh: count(body!, /class="satir" data-yeni/g) }));
  assert.equal(boxes.length, steps.length, 'sekmedeki tam kodda çubuk yoktur');
  assert.deepEqual(boxes.slice(0, 2).map(({ all, fresh }) => all === fresh), [true, true], 'ilk kez görünen dosyanın bütün satırları yenidir');
  for (const { all, fresh } of boxes.slice(2)) assert.ok(fresh > 0 && fresh < all);
});
test('telefon betikle gelir: betik yoksa sayfada bitmiş ekran ve dört resim durur', () => {
  const html = withPhone(draw('baslangic/ilk-ekran.md'), { sheet: 'a.css', script: 'a.js', phone: 'telefon.html' });
  const outside = html.replace(/<template.*?<\/template>/s, '');
  assert.ok(!outside.includes('<iframe') && !outside.includes('class="telefon"'));
  assert.equal(count(outside, /<figure class="gorsel" data-tur="ekran">/g), 5);
  assert.equal(count(outside, /<p data-simdi>Şimdi böyle: /g), 1, 'resmi olmayan tek adım birincidir');
});

// ─── Hangisini seçmeli ─────────────────────────────────────────────
test('yedi durum butonunun cevabı kitapta vardır; tablo silinmez, betik yoksa açık durur', () => {
  const before = draw('bilesenler/grup-acilir-katman.md');
  const html = answered(before, { sheet: 'a.css', script: 'a.js', screen: 'sinif.html' });
  assert.equal(choices.length, 7);
  for (const { id, name, why } of choices) {
    assert.equal(page(`bilesenler/${id}.md`).title, name);
    assert.ok(why.split(' ').length <= 22 && html.includes(`data-cevap="${id}"`));
  }
  const table = /<details open>.*?<\/details>/s;
  assert.equal(table.exec(html)![0], table.exec(before)![0]);
  assert.match(html, /<div class="cevaplar yalniz-js">/);
  assert.equal(count(html, /aria-pressed="true"/g), 1);
});
