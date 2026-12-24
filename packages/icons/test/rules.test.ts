// Denetleyicinin kendisi: kötü çizimi yakalıyor, iyi çizimi geçiriyor mu.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readSvg } from '../build/lib/base.ts';
import { buildIcon, pathsOf, readManifest, type BuiltIcon, type Entry } from '../build/lib/icons.ts';
import { circle, defineIcon, polygon, rect, ring, squircle, stroke, type Recipe } from '../build/lib/recipe.ts';
import { inspect, type Finding } from '../build/lib/rules.ts';

const entry: Entry = { name: 'sample', source: 'new', category: 'action', tags: { tr: ['örnek'], en: ['sample'] }, childAllowed: true };
const icon = (recipe: Recipe, extra: Partial<Entry> = {}): BuiltIcon => {
  const e = { ...entry, ...extra };
  return { entry: e, data: { name: e.name, grid: 24, paths: pathsOf(recipe) }, layers: recipe.layers };
};
const found = (i: BuiltIcon, level?: Finding['level']) =>
  inspect(i)
    .findings.filter((f) => !level || f.level === level)
    .map((f) => f.rule);

const good = defineIcon({ layers: [{ add: squircle(2, 2, 20, 20), cut: circle(12, 12, 4) }] });

test('kurala uyan çizim hatasız geçer', () => assert.deepEqual(found(icon(good)), []));

test('ince çizgi hatadır', () => {
  assert.deepEqual(found(icon(defineIcon({ layers: [{ add: ring(12, 12, 9, 1.4) }] })), 'error'), ['stroke']);
});

test('2 birimden az kenar payı hatadır', () => {
  assert.deepEqual(found(icon(defineIcon({ layers: [{ add: squircle(1, 2, 21, 20) }] })), 'error'), ['padding']);
});

test('1,5 birimden dar boşluk hatadır', () => {
  const layers = [{ add: rect(2, 2, 9.5, 20, 2) }, { add: rect(12.5, 2, 9.5, 20, 2) }];
  assert.deepEqual(found(icon(defineIcon({ layers })), 'error'), ['gap']);
});

test('kopuk kırıntı hatadır', () => {
  const layers = [{ add: rect(2, 2, 14, 20, 3) }, { add: circle(20, 12, 0.7) }];
  assert.ok(found(icon(defineIcon({ layers })), 'error').includes('crumb'));
});

test('üst üste binen parçada kaybolan kesik hatadır', () => {
  const frame = squircle(2, 2, 20, 20);
  const hole = rect(6, 6, 12, 12, 2);
  const bar = rect(10.5, 4, 3, 16, 1);
  assert.deepEqual(found(icon(defineIcon({ layers: [{ add: frame, cut: hole }, { add: bar }] })), 'error'), []);
  assert.deepEqual(found(icon(defineIcon({ layers: [{ add: [frame, bar], cut: hole }] })), 'error'), ['cut']);
});

test('keskin köşe ve kayık çizim uyarıdır', () => {
  assert.ok(found(icon(defineIcon({ layers: [{ add: polygon([[2, 2], [22, 2], [22, 22], [2, 22]]) }] })), 'warning').includes('corner'));
  assert.ok(found(icon(defineIcon({ layers: [{ add: stroke([[4, 6], [14, 6]], { width: 3 }) }] })), 'warning').includes('center'));
});

test('arama kelimesi yoksa ve kilit çocuğa açıksa hatadır', () => {
  assert.deepEqual(found(icon(good, { tags: { tr: ['TODO'], en: ['x'] } }), 'error'), ['text']);
  assert.deepEqual(found(icon(good, { name: 'lock-round' }), 'error'), ['child']);
  assert.deepEqual(found(icon(good, { name: 'lock-round', childAllowed: false }), 'error'), []);
});

test('ince çizgili Solar ikonu alınmaz', () => {
  const { layers } = defineIcon({ layers: [{ add: ring(12, 12, 9, 1.5) }] });
  const thin: BuiltIcon = { entry: { ...entry, source: 'solar', solarId: 'sample-bold' }, data: { name: 'sample', grid: 24, paths: pathsOf({ layers }) } };
  assert.deepEqual(found(thin, 'error'), ['stroke']);
});

test('SVG dosyasında çizgi, dönüşüm ve yol dışı öğe kabul edilmez', () => {
  const svg = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${body}</svg>`;
  assert.throws(() => readSvg(svg('<path d="M4 4h16" stroke="#000"/>'), 'a'), /çizgi/);
  assert.throws(() => readSvg(svg('<path transform="scale(2)" d="M4 4h16"/>'), 'a'), /transform/);
  assert.throws(() => readSvg(svg('<circle r="4"/>'), 'a'), /yalnızca <path>/);
  assert.throws(() => readSvg('<svg viewBox="0 0 24 20"><path d="M4 4h16"/></svg>', 'a'), /viewBox/);
});

test('markanın ikonundaki sapma hata değil uyarıdır', async () => {
  const brand = await Promise.all(readManifest().icons.filter((i) => i.source === 'tofygo').map(buildIcon));
  assert.ok(brand.every((i) => found(i, 'error').length === 0));
  assert.ok(brand.some((i) => found(i, 'warning').length > 0));
});
