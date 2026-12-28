// Bir markanın çıktısında başka bir markanın adı, yazı ailesi, rengi, çizimi, sesi ya da dosyası bulunmaz.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { leaks, notShared, tracesOf } from '../build/leak.ts';
import { brandIds, readBrand } from '../build/read.ts';
import { outputOf } from '../build/write.ts';

const packages = ['brand', 'tokens', 'art', 'motion', 'player', 'icons'] as const;
const brands = brandIds().map((id) => ({ id, traces: tracesOf(readBrand(id)) }));

test('her markanın aranacak izi var', () => {
  for (const { id, traces } of brands) {
    assert.ok(traces.words.length >= 4 && traces.colors.length >= 10, id);
    // Kendi izi kendi çıktısında bulunur: arama gerçekten arıyor.
    assert.ok(packages.some((name) => leaks(outputOf(id, name), traces).length > 0), `${id}: kendi çıktısında kendi izi bulunamadı`);
  }
});

for (const { id, traces } of brands)
  for (const other of brands)
    if (other.id !== id)
      test(`${id} çıktısında ${other.id} izi yok`, () => {
        const foreign = notShared(other.traces, traces);
        for (const name of packages) assert.deepEqual(leaks(outputOf(id, name), foreign).slice(0, 12), [], name);
      });
