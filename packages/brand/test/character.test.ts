// Maskotun iki kuralı: saydam payı duruşundan ölçülür, bitmesi beklenen hareketi döngüye girmez.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PNG } from 'pngjs';
import { checkBrand } from '../build/check.ts';
import { frameOf, marginsOf } from '../build/margins.ts';
import { brandIds, readBrand, type Brand } from '../build/read.ts';

/** 100 × 100 saydam karede dolu bir dikdörtgen. */
function drawn(left: number, top: number, right: number, bottom: number, alpha = 255): Uint8Array {
  const png = new PNG({ width: 100, height: 100 });
  png.data.fill(0);
  for (let y = top; y < bottom; y += 1) for (let x = left; x < right; x += 1) png.data[(y * 100 + x) * 4 + 3] = alpha;
  return PNG.sync.write(png);
}

test('pay, çizimin karenin dört kenarına uzaklığıdır', () => {
  assert.deepEqual(marginsOf(drawn(20, 10, 70, 95)), { top: 0.1, end: 0.3, bottom: 0.05, start: 0.2 });
  assert.equal(marginsOf(drawn(0, 0, 0, 0)), null, 'boş kare');
  assert.equal(marginsOf(drawn(0, 0, 100, 100, 60)), null, 'kenar yumuşatması çizim sayılmaz');
});

test('ortak çerçeve yerde duranlara göredir: zıplayan poz yukarı taşar, kol için yanda pay kalır', () => {
  const standing = { top: 0.12, end: 0.2, bottom: 0.05, start: 0.2 };
  const waving = { ...standing, end: 0.1 };
  const jumping = { top: 0.01, end: 0.2, bottom: 0.3, start: 0.2 };
  assert.deepEqual(frameOf([standing, waving, jumping]), { top: 0.11, inline: 0.09, bottom: 0.05 });
  assert.equal(frameOf([standing, waving], 0.05).inline, 0.05);
});

for (const id of brandIds().filter((name) => readBrand(name).character))
  test(`${id}: bitmesi beklenen hareket döngüye girerse derleme durur`, () => {
    const brand = readBrand(id);
    const own = brand.character!;
    const loops = (name: string) => {
      const changed: Brand = Object.assign(Object.create(brand) as Brand, { character: { ...own, motions: { ...own.motions, [name]: { ...own.motions[name]!, loop: true } } } });
      return checkBrand(id, changed).filter(({ level }) => level === 'error').map(({ where }) => where);
    };
    assert.deepEqual(loops('pass-by'), ['character/character.json → motions.pass-by.loop']);
    assert.deepEqual(loops('breathe'), []);
  });
