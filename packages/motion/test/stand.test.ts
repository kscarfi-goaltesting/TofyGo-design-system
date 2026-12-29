/** Bir sahnede ardı ardına gelen çizimler karakteri aynı boyda ve yerde gösterir. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { characterMotionNames } from '@ds/brand/names';
import { characterMotions, standIn, trimIn } from '../src/shared.ts';

const standing = characterMotionNames.filter((name) => characterMotions[name]?.stand);

test('kendi sahnesinde ve aynı boydaki hareketler arasında hiçbir şey kaydırılmaz', () => {
  for (const name of characterMotionNames) if (characterMotions[name]) assert.equal(standIn(name, name), undefined);
  assert.equal(characterMotions.breathe && standIn('breathe', 'hello'), undefined);
});

test('küçük duran harekete giderken küçülür, dönerken aynı yere büyür', () => {
  for (const name of standing) {
    const { scale, x, y } = characterMotions[name].stand!;
    assert.deepEqual(standIn(name, 'breathe'), { scale, x, y });
    const back = standIn('breathe', name)!;
    // Önce küçültüp sonra büyütmek karakteri olduğu yere getirir.
    assert.ok(Math.abs(scale * back.scale - 1) < 1e-9);
    for (const [there, home] of [[x, back.x], [y, back.y]] as const) assert.ok(Math.abs(there * back.scale + home) < 1e-9);
  }
});

test('başka hareketin sahnesinde duran çizimin payı, küçüldüğü kadar büyür', () => {
  for (const name of characterMotionNames) if (characterMotions[name]) for (const [edge, value] of Object.entries(characterMotions[name].trim)) assert.ok(Math.abs(trimIn(name, name)[edge as 'top'] - value) < 1e-9);
  if (!characterMotions.breathe) return;
  for (const name of standing) {
    const { trim } = characterMotions.breathe;
    const inside = trimIn(name, 'breathe');
    const { scale } = characterMotions[name].stand!;
    // Figürün eni ve boyu sahnenin ölçeğiyle küçülür.
    assert.ok(Math.abs(1 - inside.top - inside.bottom - (1 - trim.top - trim.bottom) * scale) < 1e-9);
    assert.ok(Math.abs(1 - inside.start - inside.end - (1 - trim.start - trim.end) * scale) < 1e-9);
  }
});
