import assert from 'node:assert/strict';
import { test } from 'node:test';
import { flat, search, type Row } from '../src/ara.ts';
import { read } from '../src/kitap.ts';
import { fold, render, type Page } from '../src/markdown.ts';

const { pages, byPath } = read();
const sectionsOf = (page: Page): [string, string][] => {
  const { headings, questions } = render(page, byPath, '');
  return [...headings, ...questions].map(({ id, text }) => [id, text]);
};
const rows: Row[] = pages.map((page) => [page.title, page.slug, page.description, page.group, page.tone, sectionsOf(page), page.keywords.map(fold).join(' ')]);
const first = (query: string) => search(rows, query)[0]?.slug;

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
  const lost = Object.entries(wanted).filter(([query, id]) => !search(rows, query).slice(0, 4).some(({ slug }) => slug === `bilesenler/${id}/`));
  assert.deepEqual(lost, []);
});

test('geliştiricinin yazacağı söz ilk üç sonuçta doğru sayfaya götürür', () => {
  const wanted: Record<string, string> = {
    useAnswerFlow: 'baslangic/kancalar/', useAudio: 'baslangic/kancalar/', useToast: 'baslangic/kancalar/', hook: 'baslangic/kancalar/', expo: 'baslangic/kurulum/', vite: 'baslangic/kurulum/', eslint: 'baslangic/kurulum/',
    typescript: 'baslangic/kurulum/', 'expo go': 'baslangic/sik-sorulanlar/', 'next.js': 'baslangic/sik-sorulanlar/', 'ses çıkmıyor': 'baslangic/sik-sorulanlar/', izin: 'baslangic/ses-ve-video/', 'koyu tema': 'temeller/koyu-mod/',
    'dark mode': 'temeller/koyu-mod/', font: 'temeller/yazi/', 'renk körlüğü': 'temeller/erisilebilirlik/', 'ikon ekle': 'temeller/ikonlar/', animasyon: 'temeller/hareket/', figma: 'temeller/tokenlar/', mcp: 'yapay-zeka/',
  };
  const lost = Object.entries(wanted).filter(([query, page]) => !search(rows, query).slice(0, 3).some(({ slug }) => slug.split('#')[0] === page));
  assert.deepEqual(lost, []);
});

test('başlı başına kelime, başka kelimenin içindekinden önce gelir', () => {
  const slugs = search(rows, 'şık').map(({ slug }) => slug);
  assert.equal(slugs[0], 'bilesenler/answer-option/');
  assert.ok(!slugs.includes('baslangic/sik-sorulanlar/'), 'şık arayan Sık sorulanları istemez');
  // Türkçe klavyesi olmayan ikisini de görür.
  assert.ok(search(rows, 'sik').some(({ slug }) => slug === 'baslangic/sik-sorulanlar/'));
});

test('elle yazılan sayfada bölüme götürür', () => assert.ok(search(rows, 'kurallar çatışırsa').some(({ slug }) => slug === 'temeller/ilkeler/#kurallar-catisirsa')));
test('boş aramada başlanacak yerleri, olmayan sözde boş liste verir', () => {
  assert.equal(search(rows, '').length, 6);
  assert.equal(search(rows, 'zzqx').length, 0);
});
