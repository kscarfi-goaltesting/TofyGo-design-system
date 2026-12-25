import assert from 'node:assert/strict';
import { test } from 'node:test';
import { flat, nearest, search, tokenPage } from '../src/ara.ts';
import { indexOf } from '../src/dizin.ts';
import { read } from '../src/kitap.ts';
import { render } from '../src/markdown.ts';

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
  for (const [query, id] of [['button', 'button'], ['ikon', 'icon'], ['kart', 'card'], ['hareket', '']]) {
    const found = slugs(query!);
    assert.ok(!found[0]!.startsWith(tokenPage), query);
    assert.ok(found.filter((slug) => slug.startsWith(tokenPage)).length <= 4, query);
    if (id) assert.equal(found[0], `bilesenler/${id}/`);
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
