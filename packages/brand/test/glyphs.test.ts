import assert from 'node:assert/strict';
import { test } from 'node:test';
import { byLetter } from '../build/glyphs.ts';
import { brandIds, readBrand } from '../build/read.ts';
import { flatten, parsePath } from '../../icons/build/lib/path.ts';

/** Yolun kapladığı noktalar, başladığı yere göre sıralı. */
const shapes = (d: string) =>
  flatten(parsePath(d))
    .map((polygon) => polygon.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' '))
    .sort();

for (const id of brandIds()) {
  test(`${id}: logo harf harf ayrılır, hiçbir eğri değişmez`, () => {
    const { json, logo } = readBrand(id);
    const parts = Object.values(logo.letters).map(byLetter);
    const letters = parts.flatMap((d) => d.match(/M[^M]*/g) ?? []);
    assert.equal(letters.length, json.name.replaceAll(' ', '').length);
    assert.deepEqual(parts.flatMap(shapes).sort(), Object.values(logo.letters).flatMap(shapes).sort());
  });
}

test('delik ve nokta harfiyle kalır, harfler soldan sağa dizilir', () => {
  const dotted = byLetter('M30 0h4v4h-4zm0 8h4v20h-4zM0 0h20v20H0zm5 5v10h10V5z');
  assert.equal(dotted, 'M0 0h20v20H0zm5 5v10h10V5zM30 0h4v4h-4zm0 8h4v20h-4z');
});
