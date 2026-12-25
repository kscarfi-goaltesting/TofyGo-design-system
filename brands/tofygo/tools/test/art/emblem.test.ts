// emblem.json içindeki sayılar kitteki pati çizimiyle aynı mı? emblem.svg o çizimin kopyasıdır.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { brand } from '../../art/kit.ts';

const { viewBox, base, segments } = brand.emblem!;
const svg = readFileSync(brand.path('emblem/emblem.svg'), 'utf8');

test('pati izi kitteki çizimle aynı sayılardır', () => {
  // Kitteki dosyada bütün pati 8 birim yukarı kaydırılmıştır; veri bu kaymayı içerir.
  assert.match(svg, /translate\(0 -8\)/);
  assert.equal(viewBox, /viewBox="([^"]+)"/.exec(svg)?.[1]);
  const drawn = [...svg.matchAll(/<ellipse cx="(\d+)" cy="(\d+)" rx="(\d+)" ry="(\d+)" transform="rotate\((-?\d+) (\d+) (\d+)\)"/g)].map((match) => {
    const [cx, cy, rx, ry, rotate, x, y] = match.slice(1).map(Number) as [number, number, number, number, number, number, number];
    assert.deepEqual([x, y], [cx, cy], 'parmak kendi merkezinde dönmüyor');
    return { cx, cy: cy - 8, rx, ry, rotate };
  });
  assert.deepEqual(segments, drawn);
  const [, x, y, rest] = / d="M(\d+) (\d+)([^"]+)"/.exec(svg)!;
  assert.equal(base, `M${x} ${Number(y) - 8}${rest}`);
});

test('dört parmak soldan sağa sıralıdır: reading, listening, speaking, writing', () => {
  const across = segments.map(({ cx }) => cx);
  assert.equal(across.length, 4);
  assert.deepEqual(across, [...across].sort((a, b) => a - b));
});
