import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gzipSync } from 'node:zlib';
import { iconMeta } from '@ds/icons/meta';
import { root } from '../../../scripts/lib/components.ts';
import { flat, namesOf, nearest, search, tokenPage } from '../src/ara.ts';
import { indexOf } from '../src/dizin.ts';
import { read } from '../src/kitap.ts';
import { render } from '../src/markdown.ts';
import { linesFor } from '../src/satir.ts';

const { pages, byPath } = read();
const index = indexOf(pages.map((page) => ({ page, ...render(page, byPath, '') })));
const slugs = (query: string, limit?: number) => search(index, query, limit).map(({ slug }) => slug);
const first = (query: string) => slugs(query)[0];
/** İlk `within` sonuçta beklenen sayfayı vermeyen sözler. */
const lostIn = (wanted: Record<string, string>, within: number) => Object.entries(wanted).filter(([query, page]) => !slugs(query).slice(0, within).some((slug) => slug.split('#')[0] === page));

test('Türkçe harfe ve büyük harfe bakmaz', () => {
  assert.equal(flat('İLKELER Işık ĞÜŞÖÇ'), 'ilkeler isik gusoc');
  for (const query of ['ILKELER', 'ilkeler', 'İlkeler']) assert.equal(first(query), 'temeller/ilkeler/');
  assert.equal(first('bosluk'), 'temeller/bosluk/');
});

test('bileşen adıyla, parçasıyla ve aralıklı yazımla bulunur', () => {
  assert.equal(first('Button'), 'bilesenler/button/');
  assert.equal(first('buton'), 'bilesenler/button/');
  assert.equal(first('answergroup'), 'bilesenler/answer-group/');
  assert.equal(first('answer group'), 'bilesenler/answer-group/');
});

test('Türkçe adıyla bulunur', () => {
  const wanted: Record<string, string> = {
    sekme: 'tabs', düğme: 'button', şık: 'answer-option', takvim: 'calendar', 'onay kutusu': 'checkbox', tablo: 'table', sayfalama: 'pagination', 'açılır menü': 'dropdown-menu',
    'tarih seç': 'date-picker', 'dosya yükle': 'file-upload', 'ilerleme çubuğu': 'progress-bar', şifre: 'password-field', 'alt menü': 'navigation-bar', yükleniyor: 'spinner', pencere: 'dialog',
  };
  assert.deepEqual(lostIn(Object.fromEntries(Object.entries(wanted).map(([query, id]) => [query, `bilesenler/${id}/`])), 4), []);
});

test('başka sistemlerde öğrenilen adla bulunur', () => {
  const wanted: Record<string, string> = {
    modal: 'dialog', popup: 'dialog', snackbar: 'toast', bildirim: 'toast', 'açılır pencere': 'dialog', anahtar: 'switch', toggle: 'switch', dropdown: 'dropdown-menu', drawer: 'sheet', 'bottom sheet': 'sheet',
    sidebar: 'side-navigation', loader: 'spinner', carousel: 'carousel', 'date picker': 'date-picker', accordion: 'accordion', tooltip: 'tooltip', otp: 'pin-input',
  };
  assert.deepEqual(lostIn(Object.fromEntries(Object.entries(wanted).map(([query, id]) => [query, `bilesenler/${id}/`])), 3), []);
  for (const [query, id] of [['modal', 'dialog'], ['snackbar', 'toast'], ['takvim', 'calendar'], ['anahtar', 'switch']]) assert.equal(first(query!), `bilesenler/${id}/`, query);
});

test('token, kodda nasıl yazılırsa yazılsın kendi satırına götürür', () => {
  assert.ok(index.tokens.length > 300);
  assert.deepEqual(index.tokens.filter(([name]) => first(name) !== `${tokenPage}#${name}`).map(([name]) => name), []);
  for (const query of ['fill.primary.default', 'fill-primary-default', '--tg-fill-primary-default', '--ds-fill-primary-default', 'var(--tg-fill-primary-default)', 't.fill.primary.default']) assert.equal(first(query), `${tokenPage}#fill.primary.default`, query);
  assert.equal(first('t.motion.pressIn'), `${tokenPage}#motion.press-in`);
});

test('renk kodu o rengi taşıyan token’ları verir', () => {
  for (const query of ['#8350da', '#8350DA', '8350da', '#8350daff']) {
    const found = slugs(query, 20);
    assert.ok(found.includes(`${tokenPage}#fill.primary.default`) && found.every((slug) => slug.startsWith(tokenPage)), query);
  }
  assert.ok(slugs('#fff', 20).includes(`${tokenPage}#surface.raised`));
});

test('düz sözde token’lar bileşenin önüne geçmez', () => {
  for (const [query, page] of [['button', 'bilesenler/button/'], ['takvim', 'bilesenler/calendar/'], ['ikon', 'temeller/ikonlar/'], ['hareket', 'temeller/hareket/']]) {
    const found = slugs(query!);
    assert.equal(found[0], page, query);
    assert.ok(found.filter((slug) => slug.startsWith(tokenPage)).length <= 6, query);
  }
});

test('geliştiricinin yazacağı söz ilk üç sonuçta doğru sayfaya götürür', () => {
  const wanted: Record<string, string> = {
    useAnswerFlow: 'baslangic/kancalar/', useAudio: 'baslangic/kancalar/', useToast: 'baslangic/kancalar/', hook: 'baslangic/kancalar/', expo: 'baslangic/kurulum/', vite: 'baslangic/kurulum/', eslint: 'baslangic/kurulum/',
    typescript: 'baslangic/kurulum/', 'expo go': 'baslangic/sik-sorulanlar/', 'next.js': 'baslangic/sik-sorulanlar/', 'ses çıkmıyor': 'baslangic/sik-sorulanlar/', izin: 'baslangic/ses-ve-video/', 'koyu tema': 'temeller/koyu-mod/',
    'dark mode': 'temeller/koyu-mod/', font: 'temeller/yazi/', 'renk körlüğü': 'temeller/erisilebilirlik/', 'ikon ekle': 'temeller/ikonlar/', animasyon: 'temeller/hareket/', figma: 'temeller/tokenlar/', mcp: 'yapay-zeka/',
  };
  assert.deepEqual(lostIn(wanted, 3), []);
});

test('başlı başına kelime, başka kelimenin içindekinden önce gelir', () => {
  assert.equal(first('şık'), 'bilesenler/answer-option/');
  assert.ok(!slugs('şık').includes('baslangic/sik-sorulanlar/'), 'şık arayan Sık sorulanları istemez');
  // Türkçe klavyesi olmayan ikisini de görür.
  assert.ok(slugs('sik').includes('baslangic/sik-sorulanlar/'));
});

test('elle yazılan sayfada bölüme götürür', () => assert.ok(slugs('kurallar çatışırsa').includes('temeller/ilkeler/#kurallar-catisirsa')));
test('boş aramada başlanacak yerleri, olmayan sözde boş liste verir', () => {
  assert.equal(slugs('').length, 6);
  assert.equal(slugs('zzqx').length, 0);
});

test('boş sonuçta en yakın adları önerir, ilgisizini önermez', () => {
  const wanted: Record<string, string> = { dialg: 'bilesenler/dialog/', snakbar: 'bilesenler/toast/', buttom: 'bilesenler/button/', tootlip: 'bilesenler/tooltip/', takvım: 'bilesenler/calendar/', 'fil.primary.defalt': `${tokenPage}#fill.primary.default`, '#8350db': `${tokenPage}#fill.primary.default` };
  for (const [query, slug] of Object.entries(wanted)) {
    const near = nearest(index, query);
    assert.ok(near.length <= 3);
    assert.ok([...slugs(query), ...near.map((hit) => hit.slug)].includes(slug), `${query}: ${near.map((hit) => hit.slug).join(', ')}`);
  }
  assert.deepEqual(nearest(index, 'zzqx'), []);
});

// ─── Satır ─────────────────────────────────────────────────────────
const lines = (query: string, native = false) => linesFor(index, query, native).lines;
const nameOf = ({ title }: { title: string[] }) => title.join('');

test('ana rengin kodunu yazınca ilk satır rengin kendisidir', () => {
  for (const query of ['#8350da', '8350DA']) {
    const [top] = lines(query);
    assert.deepEqual([nameOf(top!), top!.kind, top!.colors, top!.code], ['fill.primary.default', 'Renk', ['#8350da', '#b596e9'], 'var(--tg-fill-primary-default)'], query);
  }
});

test('her türün satırı kendi resmiyle gelir', () => {
  const [button] = lines('button');
  assert.equal(button!.kind, 'Bileşen');
  assert.ok(existsSync(`${root}kitap/.gitbook/assets/${button!.crop![0]}.png`));
  const [space] = lines('space.md');
  assert.deepEqual([space!.kind, space!.value, space!.code], ['Token', '24 px', 'var(--tg-space-md)']);
  assert.equal(lines('type.question')[0]!.value, 'Aa');
  const [icon] = lines('ListenIcon');
  assert.deepEqual([icon!.kind, icon!.sign, icon!.code], ['İkon', 'listen', 'ListenIcon']);
  assert.equal(lines('ayarlar')[0]!.kind, 'Ekran');
  const [page] = lines('koyu mod');
  assert.deepEqual([page!.kind, page!.sign, page!.code], ['Sayfa', 'moon', undefined]);
});

test('kopyalanan ad kodda vardır', () => {
  const css = readFileSync(`${root}packages/tokens/dist/tokens.css`, 'utf8');
  const wrong = index.tokens.flatMap(([name]) => {
    const [line] = lines(name);
    // CSS'te karşılığı olmayan token'ın web'de kopyalanacak adı da yoktur.
    return !line!.code || css.includes(`${line!.code.slice(4, -1).replace('--tg-', '--ds-')}:`) ? [] : [line!.code];
  });
  assert.deepEqual(wrong, []);
  assert.equal(lines('breakpoint.md')[0]!.code, undefined);
  assert.equal(lines('breakpoint.md', true)[0]!.code, 't.breakpoint.md');
  assert.equal(lines('motion.press-in', true)[0]!.code, 't.motion.pressIn');
  assert.deepEqual(iconMeta.filter(({ exportName }) => lines(exportName)[0]!.code !== exportName).map(({ name }) => name), []);
});

test('ikon Türkçe ve İngilizce sözüyle bulunur, sayfaların arasını doldurmaz', () => {
  for (const [query, name] of [['hoparlör', 'listen'], ['takvim', 'calendar'], ['speaker', 'listen']]) assert.ok(lines(query!).some((line) => line.kind === 'İkon' && nameOf(line) === name), query);
  for (const query of ['kart', 'oyun', 'ekle', 'ses']) assert.ok(lines(query).filter(({ kind }) => kind === 'İkon').length <= 3, query);
});

test('aynı adlı sayfalar tek satırdadır, ötekilere satırdan gidilir', () => {
  for (const query of ['soru', 'ayarlar', 'hareket', 'renk', 'yazı', 'kod', 'kurallar']) {
    const names = lines(query).filter(({ code }) => !code).map((line) => flat(nameOf(line)));
    assert.equal(new Set(names).size, names.length, `${query}: ${names.join(', ')}`);
  }
  const soru = lines('soru').find((line) => nameOf(line) === 'Soru')!;
  assert.ok(soru.others.length > 0 && soru.others.every(({ place, slug }) => place && slug !== soru.slug));
});

test('rengin Türkçe ve İngilizce adı önce rengin kendisini, hemen ardından Renk sayfasını verir', () => {
  const [top] = lines('primary').filter(({ kind }) => kind === 'Renk');
  assert.equal(nameOf(top!), 'fill.primary.default');
  assert.equal(first('ana renk'), 'temeller/renk/');
  const wanted = { sarı: 'accent', yellow: 'accent', mor: 'primary', purple: 'primary', yeşil: 'correct', green: 'correct', kırmızı: 'danger', red: 'danger' };
  for (const [query, role] of Object.entries(wanted)) {
    const found = lines(query);
    assert.equal(nameOf(found[0]!), `fill.${role}.default`, query);
    assert.ok(found.slice(0, 3).some(({ slug }) => slug === 'temeller/renk/'), `${query}: Renk sayfası ilk üç satırda değil`);
    // Aynı renk listeyi doldurmaz: açığı ve koyusu da görünür. Yalnızca koyu temada o renge dönen token gelmez.
    const shades = found.filter(({ kind }) => kind === 'Renk').map(({ colors }) => colors![0]!);
    assert.ok(new Set(shades).size >= Math.ceil(shades.length / 2) && shades.length <= 6, `${query}: ${shades.join(' ')}`);
    assert.deepEqual(shades.filter((shade) => !namesOf(shade).includes(flat(query))), [], query);
  }
  // Açığı ya da koyusu da istenir. Markada olmayan renk için benzeri gösterilmez.
  assert.equal(lines('açık sarı')[0]!.colors![0], '#ffecb3');
  for (const query of ['turuncu', 'mavi', 'orange', 'blue']) {
    assert.deepEqual(search(index, query).filter(({ slug }) => slug.startsWith(tokenPage)), [], query);
    // Harfi benzeyen bir bileşen (`turuncu` ile “yer tutucu”) önerilmez: markanın renkleri gösterilir.
    assert.deepEqual(nearest(index, query).map(({ slug }) => slug), ['temeller/renk/'], query);
  }
});

test('markanın renge verdiği ad da aranır ve satırda yazar', () => {
  for (const [query, name] of [['street light', 'fill.accent.default'], ['City Park', 'fill.correct.default']]) assert.equal(nameOf(lines(query!)[0]!), name, query);
  assert.match(lines('sarı')[0]!.line, /^#ffd966 Street Light\. /);
  assert.match(lines('mor')[0]!.line, /^açık\s#8350da Passport, koyu\s#b596e9 Dusk\. /);
});

test('renk adı başka markada da kendi renginden okunur', () => {
  const words: Record<string, [brand: string[], accent: string[]]> = { kerte: [['turkuaz', 'teal'], ['turuncu', 'orange']], pirpir: [['mavi', 'blue'], ['sarı', 'yellow']] };
  for (const [id, asked] of Object.entries(words)) {
    const { ref } = JSON.parse(readFileSync(`${root}brands/${id}/tokens/color.json`, 'utf8')) as { ref: Record<string, Record<string, { $value: string | { hex: string } }>> };
    const hex = (family: string, step: string) => {
      const { $value } = ref[family]![step]!;
      return (typeof $value === 'string' ? $value : $value.hex).toLowerCase();
    };
    for (const [family, step, ...names] of [['green', '500', 'yesil', 'green'], ['red', '600', 'kirmizi', 'red']] as const) for (const name of names) assert.ok(namesOf(hex(family, step)).includes(name), `${id}: ${family}`);
    const own = { ...index, colors: {}, tokens: [['fill.accent.default', hex('accent', '400'), 'Vurgu'], ['fill.primary.default', hex('brand', '500'), 'Ana buton']] as typeof index.tokens };
    for (const [at, name] of ['fill.primary.default', 'fill.accent.default'].entries()) for (const query of asked[at]!) assert.equal(search(own, query)[0]!.slug, `${tokenPage}#${name}`, `${id}: ${query}`);
  }
});

test('sığmayan sonuçların sayısı bilinir ve hepsi istenebilir', () => {
  const { lines: shown, found } = linesFor(index, 'buton', false);
  assert.equal(shown.length, 12);
  assert.ok(found > 12);
  const all = linesFor(index, 'buton', false, Infinity).lines;
  assert.equal(all.length, found);
  assert.deepEqual(all.slice(0, 12).map(nameOf), shown.map(nameOf), 'kalanlar açılınca ilk satırlar yerinden oynamaz');
});

test('token’lar küçükten büyüğe gelir', () => {
  const sizes = lines('space').filter(({ kind }) => kind === 'Token').map(nameOf);
  assert.deepEqual(sizes, ['space.none', 'space.xs', 'space.sm', 'space.md', 'space.lg', 'space.xl']);
});

test('arama dizini 36 KB’ı geçmez', () => assert.ok(gzipSync(JSON.stringify(index)).length <= 36 * 1024));
