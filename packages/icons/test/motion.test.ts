// İkon hareketlerinin kuralları: süre, kareler, eğri, parça adları.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { iconMotions, motionFor } from '../src/motion.ts';
import type { IconData, IconMotionName } from '../src/types.ts';
import { packs } from './packs.ts';

const motions = Object.entries(iconMotions) as [IconMotionName, (typeof iconMotions)[IconMotionName]][];

test('hareket 420 ms ya da daha kısadır, kareler 0 ile başlar 1 ile biter', () => {
  for (const [name, m] of motions) {
    assert.ok(m.duration > 0 && m.duration <= 420, name);
    for (const t of m.tracks) {
      const at = t.keyframes.map((k) => k.at);
      assert.equal(at[0], 0, name);
      assert.equal(at.at(-1), 1, name);
      assert.ok(at.every((v, i) => i === 0 || v > at[i - 1]!), `${name}: kareler sıralı değil`);
    }
  }
});

test('sıçrayan eğri opaklıkta kullanılmaz, opaklık 0 ile 1 arasında kalır', () => {
  for (const [name, m] of motions)
    for (const t of m.tracks.filter((x) => x.property === 'opacity')) {
      assert.notEqual(t.easing, 'settle', name);
      assert.ok(t.keyframes.every((k) => k.value >= 0 && k.value <= 1), name);
    }
});

test('hareket bitince ikon düz çizimiyle aynıdır; yalnızca toggle yarım tur dönük kalır', () => {
  for (const [name, m] of motions)
    for (const t of m.tracks) {
      const last = t.keyframes.at(-1)!.value;
      if (name === 'toggle') assert.equal(last, 180);
      else if (t.property === 'rotate') assert.equal(last % 360, 0, name);
      else assert.equal(last, t.property.startsWith('translate') ? 0 : 1, `${name}: ${t.property}`);
    }
});

test('aynı parçanın aynı özelliğini iki iz birden sürmez', () => {
  for (const [name, m] of motions) {
    const keys = m.tracks.map((t) => `${t.part} ${t.property}`);
    assert.equal(new Set(keys).size, keys.length, name);
  }
});

for (const { name: pack, icons } of packs)
  test(`${pack}: hareketin istediği her parça ikonda vardır ve her hareketi kullanan bir ikon vardır`, () => {
    const used = new Set(icons.map(([, i]) => i.motion));
    for (const [name] of motions) assert.ok(used.has(name), `${name}: kullanan ikon yok`);
    for (const [, { name, motion, paths }] of icons)
      for (const { part } of motion ? iconMotions[motion].tracks : [])
        assert.ok(part === 'all' || paths.some((p) => p.part === part), `${name}: "${part}" parçası yok`);
  });

test('motionFor merkezi ve kaymayı ikonun ızgarasına çevirir', () => {
  const sample = (grid: IconData['grid']): IconData => ({ name: 'sample', grid, paths: [] });
  const body = (grid: IconData['grid']) => motionFor(sample(grid), 'listen')!.parts['body']![0]!;
  assert.deepEqual([body(24).origin, body(96).origin], [[7, 12], [28, 48]]);
  // Merkezi yazılmayan iz ikonun ortasını alır.
  const slide = (grid: IconData['grid']) => motionFor(sample(grid), 'favorite')!.parts['all']!.find((t) => t.property === 'translateY')!;
  assert.deepEqual([slide(24).origin, slide(96).origin], [[12, 12], [48, 48]]);
  assert.deepEqual(slide(96).keyframes, slide(24).keyframes.map(({ at, value }) => ({ at, value: value * 4 })));
  assert.equal(motionFor(sample(24)), undefined);
  assert.equal(motionFor({ ...sample(24), motion: 'select' })!.duration, 380);
});
