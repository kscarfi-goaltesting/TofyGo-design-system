// Denetleyicinin kendisi: kötü çizimi yakalıyor, iyi çizimi geçiriyor mu.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readSvg } from '../build/lib/base.ts';
import { pathsOf, type BuiltIcon, type Entry } from '../build/lib/icons.ts';
import { circle, polygon, rect, ring, squircle, stroke, type Layer } from '../build/lib/recipe.ts';
import { inspect, type Finding } from '../build/lib/rules.ts';

const entry: Entry = { name: 'sample', source: 'new', category: 'action', tags: { tr: ['örnek'], en: ['sample'] }, childAllowed: true };
const icon = (layers: Layer[], extra: Partial<Entry> = {}): BuiltIcon => {
  const e = { ...entry, ...extra };
  return { entry: e, source: e.source, tags: e.tags, data: { name: e.name, grid: 24, paths: pathsOf({ layers }) }, layers };
};
const found = (i: BuiltIcon, level?: Finding['level']) =>
  inspect(i)
    .findings.filter((f) => !level || f.level === level)
    .map((f) => f.rule);

const good = [{ add: squircle(2, 2, 20, 20), cut: circle(12, 12, 4) }];
const thin = [{ add: ring(12, 12, 9, 1.4) }];

test('kurala uyan çizim hatasız geçer', () => assert.deepEqual(found(icon(good)), []));

test('ince çizgi hatadır', () => {
  assert.deepEqual(found(icon(thin), 'error'), ['stroke']);
});

test('2 birimden az kenar payı hatadır', () => {
  assert.deepEqual(found(icon([{ add: squircle(1, 2, 21, 20) }]), 'error'), ['padding']);
});

test('1,5 birimden dar boşluk hatadır', () => {
  const layers = [{ add: rect(2, 2, 9.5, 20, 2) }, { add: rect(12.5, 2, 9.5, 20, 2) }];
  assert.deepEqual(found(icon(layers), 'error'), ['gap']);
});

test('kopuk kırıntı hatadır', () => {
  const layers = [{ add: rect(2, 2, 14, 20, 3) }, { add: circle(20, 12, 0.7) }];
  assert.ok(found(icon(layers), 'error').includes('crumb'));
});

test('üst üste binen parçada kaybolan kesik hatadır', () => {
  const frame = squircle(2, 2, 20, 20);
  const hole = rect(6, 6, 12, 12, 2);
  const bar = rect(10.5, 4, 3, 16, 1);
  assert.deepEqual(found(icon([{ add: frame, cut: hole }, { add: bar }]), 'error'), []);
  assert.deepEqual(found(icon([{ add: [frame, bar], cut: hole }]), 'error'), ['cut']);
});

test('keskin köşe, kayık, hafif ve ağır çizim uyarıdır', () => {
  assert.ok(found(icon([{ add: polygon([[2, 2], [22, 2], [22, 22], [2, 22]]) }]), 'warning').includes('corner'));
  assert.ok(found(icon([{ add: stroke([[4, 6], [14, 6]], { width: 3 }) }]), 'warning').includes('center'));
  for (const size of [4, 20]) assert.deepEqual(found(icon([{ add: rect(12 - size / 2, 12 - size / 2, size, size, 1) }])), ['mass'], `${size} birimlik kare`);
});

test('arama kelimesi yoksa ve kilit çocuğa açıksa hatadır', () => {
  assert.deepEqual(found(icon(good, { tags: { tr: ['TODO'], en: ['x'] } }), 'error'), ['text']);
  assert.deepEqual(found(icon(good, { name: 'lock-round' }), 'error'), ['child']);
  assert.deepEqual(found(icon(good, { name: 'lock-round', childAllowed: false }), 'error'), []);
});

test('ince çizgili Solar ikonu alınmaz', () => {
  const { layers: _, ...solar } = icon([{ add: ring(12, 12, 9, 1.5) }], { source: 'solar', solarId: 'sample-bold' });
  assert.deepEqual(found(solar, 'error'), ['stroke']);
});

test('listede yazmayan sabit renk, 24 dışı ızgara ve 1 KB üstü çizim hatadır', () => {
  const plain = icon(good);
  const painted = { ...plain, data: { ...plain.data, paths: plain.data.paths.map((p) => ({ ...p, tone: 'reward' as const })) } };
  assert.deepEqual(found(painted, 'error'), ['color']);
  assert.deepEqual(found({ ...painted, entry: { ...entry, tone: 'reward' } }, 'error'), []);
  const large: BuiltIcon = { ...plain, data: { ...plain.data, grid: 96 } };
  assert.ok(found(large, 'error').includes('grid'));
  assert.ok(!found({ ...large, source: 'brand' }).includes('grid'), 'markanın kendi ikonu 96 olabilir');
  const spiral = Array.from({ length: 200 }, (_, i) => circle(12 + (i / 200) * 9 * Math.cos(i), 12 + (i / 200) * 9 * Math.sin(i), 0.8));
  assert.ok(found(icon([{ add: spiral }]), 'error').includes('size'));
});

test('SVG dosyasında çizgi, dönüşüm ve yol dışı öğe kabul edilmez', () => {
  const svg = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${body}</svg>`;
  assert.throws(() => readSvg(svg('<path d="M4 4h16" stroke="#000"/>'), 'a'), /çizgi/);
  assert.throws(() => readSvg(svg('<path transform="scale(2)" d="M4 4h16"/>'), 'a'), /transform/);
  assert.throws(() => readSvg(svg('<circle r="4"/>'), 'a'), /yalnızca <path>/);
  assert.throws(() => readSvg('<svg viewBox="0 0 24 20"><path d="M4 4h16"/></svg>', 'a'), /viewBox/);
});

test('markanın kendi çizimindeki sapma hata değil uyarıdır', () => {
  assert.deepEqual(found(icon(thin, { source: 'brand' }), 'error'), []);
  assert.ok(found(icon(thin, { source: 'brand' }), 'warning').includes('stroke'));
});
