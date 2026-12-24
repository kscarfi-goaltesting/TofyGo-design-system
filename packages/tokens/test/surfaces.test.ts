import assert from 'node:assert/strict';
import { test } from 'node:test';
import Color from 'colorjs.io';
import { hexOf } from '../build/css.ts';
import { colorModes, loadTokens, type ColorMode } from '../build/load.ts';

/**
 * Aynı modda iki farklı yüzey tonu birbirinden ayrılır. Koyu modda mint ile lila aynı mora düşünce kart da, durum da kayboluyordu.
 * OKLab farkı 0,03: yan yana duran iki büyük yüzeyin arası bu değerin altında zor seçilir. Bugünkü en yakın ayrı çift 0,0346.
 */
const enough = 0.03;

/** Bilerek aynı renge bağlananlar. Yeni satır ancak iki ad gerçekten aynı şeyi anlatıyorsa eklenir. */
const same: { ids: string[]; modes: readonly ColorMode[]; why: string }[] = [
  { ids: ['fill.correct.subtle', 'tone.mint.surface'], modes: colorModes, why: 'Doğru cevabın zemini nane yüzeyidir' },
  { ids: ['fill.not-yet.subtle', 'tone.sun.surface'], modes: colorModes, why: '"Henüz değil" zemini güneş yüzeyidir' },
  { ids: ['fill.primary.subtle', 'fill.info.subtle'], modes: colorModes, why: 'Bilgi ayrı bir renk değildir, ana rengin açık tonudur' },
  { ids: ['fill.primary.subtle', 'fill.info.subtle', 'tone.lilac.surface'], modes: ['light', 'light-high'], why: 'Açık modda ana rengin açık tonu lila yüzeydir' },
  { ids: ['fill.primary.subtle', 'fill.info.subtle', 'fill.critical.subtle', 'tone.dusk.surface'], modes: ['dark', 'dark-high'], why: 'Koyu modda sakin zemin tektir. Kırmızı yoktur: silme işini ikon ve kelime anlatır' },
];

const surface = /^(tone\..+\.surface|fill\..+\.subtle)$/;

test('aynı modda iki farklı yüzey tonu birbirinden ayrılır', async () => {
  const table = await loadTokens();
  const surfaces = table.tokens.filter((token) => surface.test(token.id));
  assert.ok(surfaces.length >= 15, `yalnızca ${surfaces.length} yüzey bulundu`);
  const used = new Set<string>();
  const problems = colorModes.flatMap((mode) => {
    const hex = surfaces.map((token) => hexOf(token.values[`${mode}|child`] as Parameters<typeof hexOf>[0]));
    return surfaces.flatMap((a, i) =>
      surfaces.slice(i + 1).flatMap((b, j) => {
        const difference = new Color(hex[i]!).deltaE(new Color(hex[i + 1 + j]!), 'OK');
        if (difference >= enough) return [];
        const rows = same.filter(({ ids, modes }) => modes.includes(mode) && ids.includes(a.id) && ids.includes(b.id));
        for (const { why } of rows) used.add(why);
        return rows.length ? [] : [`${mode}: ${a.id} ${hex[i]} ile ${b.id} ${hex[i + 1 + j]} arasında ${difference.toFixed(4)}, en az ${enough} olmalı`];
      }),
    );
  });
  assert.deepEqual(problems, []);
  assert.deepEqual(same.filter(({ why }) => !used.has(why)).map(({ why }) => why), [], 'listede artık aynı olmayan bir satır var');
});
