// İkon hareketlerinin kuralları: süre, kareler, eğri, parça adları.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as pack from '../src/index.ts';
import type { IconData, IconMotionName } from '../src/types.ts';

const { iconMotions, motionFor } = pack;
const motions = Object.entries(iconMotions) as [IconMotionName, (typeof iconMotions)[IconMotionName]][];
const icons = Object.values(pack).filter((v): v is IconData => typeof v === 'object' && 'paths' in v);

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

test('hareketin istediği her parça ikonda vardır ve her hareketi kullanan bir ikon vardır', () => {
  const used = new Set(icons.map((i) => i.motion));
  for (const [name] of motions) assert.ok(used.has(name), `${name}: kullanan ikon yok`);
  for (const icon of icons.filter((i) => i.motion))
    for (const t of iconMotions[icon.motion!].tracks)
      assert.ok(t.part === 'all' || icon.paths.some((p) => p.part === t.part), `${icon.name}: "${t.part}" parçası yok`);
});

test('motionFor merkezi ve kaymayı ikonun ızgarasına çevirir', () => {
  const brand = motionFor(pack.ListenIcon)!;
  assert.deepEqual(brand.parts['body']![0]!.origin, [28, 48]);
  const solar = motionFor(pack.BookmarkIcon)!;
  assert.deepEqual(solar.parts['all']!.find((t) => t.property === 'translateY')!.origin, [12, 12]);
  assert.equal(motionFor(pack.CloseIcon), undefined);
  assert.equal(motionFor(pack.CloseIcon, 'select')!.duration, 380);
});
