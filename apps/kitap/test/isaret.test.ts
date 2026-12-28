// Kitabın dili: her sayfanın kendi damgası vardır, bölümün başında Tofy durur, dev iz yalnızca kapaktadır (karar 0019).
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { emblemShape } from '@ds/brand';
import { iconMeta } from '@ds/icons/meta';
import { root } from '../../../scripts/lib/components.ts';
import { poseOf } from '../src/isaret.ts';
import { missing, shell } from '../src/kabuk.ts';
import { read } from '../src/kitap.ts';
import { render } from '../src/markdown.ts';

const { pages, byPath } = read();
const at = (path: string) => pages.find((page) => page.path === path)!;
const drawn = (path: string) => {
  const page = path === '404.md' ? missing() : at(path);
  return shell({ page, up: '', ...(({ html, headings }) => ({ body: html, headings }))(render(page, byPath, '')), pages, previous: undefined, next: undefined, css: '', js: '' });
};
/** Sayfanın kapağı: başlığın durduğu alan. */
const head = (html: string) => html.slice(html.indexOf('<div class="yuz"'), html.indexOf('<article'));

test('her sayfanın kendi ikonu var ve hiçbiri iz değil', () => {
  const known = new Set(iconMeta.map(({ name }) => name));
  assert.deepEqual(pages.filter(({ sign }) => !known.has(sign) || sign.startsWith('emblem')).map(({ path, sign }) => `${path}: ${sign}`), []);
});

test('Storybook’ta eşi olan sayfa oradaki damgayı taşır', () => {
  const byExport = new Map(iconMeta.map(({ name, exportName }) => [exportName, name]));
  const heroes = globSync(`${root}apps/docs/src/pages/*.tsx`).flatMap((file) => [...readFileSync(file, 'utf8').matchAll(/<Hero [^>]*?title="([^"]+)"[^>]*? icon=\{(?:icons\.)?(\w+)\}/g)].map(([, title, icon]) => ({ title: title!, icon: byExport.get(icon!)! })));
  // İz taşıyan ikon kitapta kullanılmaz; o sayfanın kendi ikonu vardır.
  const pairs = heroes.filter(({ icon }) => !icon.startsWith('emblem')).flatMap(({ title, icon }) => pages.filter((page) => page.title === title && /^(?:temeller\/|katki)/.test(page.path)).map(({ sign }) => ({ title, icon, sign })));
  assert.ok(pairs.length >= 10, `${pairs.length} eş bulundu`);
  assert.deepEqual(pairs.filter(({ icon, sign }) => icon !== sign), []);
});

test('dev iz yalnızca kapakta durur', () => {
  const mark = `viewBox="${emblemShape.viewBox}"`;
  assert.ok(drawn('README.md').includes(mark));
  assert.deepEqual(['temeller/README.md', 'temeller/renk.md', 'bilesenler/button.md', 'ekranlar/soru.md', 'katki.md', '404.md'].filter((path) => drawn(path).includes(mark)), []);
});

test('şemada iz yalnızca kendisi anlatılırken çizilir', () => {
  const folder = `${root}kitap/.gitbook/assets/sema/`;
  const found = globSync(`${folder}**/*.svg`).filter((file) => readFileSync(file, 'utf8').includes(emblemShape.base!)).map((file) => file.slice(folder.length));
  // Amblemin parçaları ve katkının yolu.
  assert.deepEqual(found.sort(), ['ilkeler/pati-dar.svg', 'ilkeler/pati.svg', 'katki/yol-dar.svg', 'katki/yol.svg']);
});

test('bölümün ilk sayfasında ve kayıp sayfada bir Tofy, ötekilerde sayfanın damgası durur', () => {
  for (const path of ['temeller/README.md', 'hareket/README.md', 'bilesenler/README.md', 'ekranlar/README.md', 'metin/README.md', '404.md']) {
    const top = head(drawn(path));
    assert.equal(top.split('gorsel/tofy/poz/').length - 1, 1, path);
    assert.ok(!top.includes('class="damga"'), path);
  }
  for (const path of ['temeller/renk.md', 'bilesenler/button.md', 'hareket/basis.md']) {
    const top = head(drawn(path));
    assert.ok(top.includes('class="damga"') && !top.includes('gorsel/tofy/'), path);
  }
});

test('karakteri olmayan markada bölümün başında da damga durur', () => {
  assert.equal(poseOf('temeller/README.md'), 'reading');
  assert.equal(poseOf('temeller/README.md', {}), undefined);
  assert.equal(poseOf('temeller/renk.md'), undefined);
});
