/** Bir sahnede ardı ardına gelen çizimler karakteri aynı boyda ve yerde gösterir. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { characterMotionNames } from '@ds/brand/names';
import { characterMotions, standIn } from '../src/shared.ts';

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
