import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { brandIds, readBrand } from '../../brand/build/read.ts';
import { measureContrast } from '../build/contrast.ts';
import { loadTokens } from '../build/load.ts';
import { rampFrom, tableOf } from '../build/ramp.ts';
import { closeSurfaces, surfacePairs } from '../build/surfaces.ts';

// Koyu modda başarı ile sakin yüzey aynı renge düşünce kart da, durum da kayboluyordu. Varsayılan markada en yakın ayrı çift 0,0346'dır.
for (const brand of brandIds())
  test(`${brand}: aynı modda iki farklı yüzey tonu birbirinden ayrılır`, async () => {
    const table = await loadTokens({ brand });
    const { pairs, unused } = surfacePairs(table);
    assert.ok(pairs.length >= 400, `yalnızca ${pairs.length} çift bulundu`);
    assert.deepEqual(closeSurfaces(table), []);
    assert.deepEqual(unused, [], 'listede artık aynı olmayan bir satır var');
  });

test('hangi ana renkten başlarsa başlasın, yeni markanın zeminleri karışmaz ve üstündeki yazı okunur', async () => {
  const others = Object.fromEntries(['type', 'shape', 'motion'].map((file) => [`brand/${file}.json`, readFileSync(readBrand(brandIds()[0]!).path(`tokens/${file}.json`), 'utf8')]));
  // Renk çemberi, gri, siyah ve anlamlı renklerin kendisi: yeşil markada sakin zemin başarı zeminine benzer.
  for (const brand of ['#1f6feb', '#0b8f5a', '#1db954', '#c62828', '#ff5a5f', '#f08a00', '#d4a017', '#7a9a01', '#00a3a3', '#8a4fe0', '#e0447c', '#6b7280', '#000000']) {
    const { colors } = await rampFrom({ brand }, others);
    const table = await tableOf(colors, others);
    assert.deepEqual(closeSurfaces(table), [], brand);
    assert.deepEqual(measureContrast(table).results.filter(({ ratio, minimum }) => ratio < minimum), [], brand);
  }
});
