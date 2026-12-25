import assert from 'node:assert/strict';
import { test } from 'node:test';
import Color from 'colorjs.io';
import { brandIds } from '../../brand/build/read.ts';
import { hexOf } from '../build/css.ts';
import { colorModes, loadTokens, type ColorMode } from '../build/load.ts';

/**
 * Aynı modda iki farklı yüzey tonu birbirinden ayrılır. Koyu modda başarı ile sakin yüzey aynı renge düşünce kart da, durum da kayboluyordu.
 * OKLab farkı 0,03: yan yana duran iki büyük yüzeyin arası bu değerin altında zor seçilir. Bugünkü en yakın ayrı çift 0,0346.
 */
const enough = 0.03;

/** Bilerek aynı renge bağlananlar. Yeni satır ancak iki ad gerçekten aynı şeyi anlatıyorsa eklenir. */
const same: { ids: string[]; modes: readonly ColorMode[]; why: string }[] = [
  { ids: ['fill.correct.subtle', 'tone.success.surface'], modes: ['light', 'light-high'], why: 'Doğru cevabın zemini başarı yüzeyidir' },
  { ids: ['fill.not-yet.subtle', 'tone.notice.surface'], modes: ['light', 'light-high'], why: '"Henüz değil" zemini uyarı yüzeyidir' },
  {
    ids: ['tone.calm.surface', 'tone.record.surface', 'tone.notice.surface', 'tone.success.surface', 'tone.play.surface'],
    modes: ['dark', 'dark-high'],
    why: 'Koyu temada tam ekran zemin tek gecedir. Tonun rengini ışıklı kart taşır',
  },
  { ids: ['fill.primary.subtle', 'fill.info.subtle'], modes: colorModes, why: 'Bilgi ayrı bir renk değildir, ana rengin açık tonudur' },
  { ids: ['fill.primary.subtle', 'fill.info.subtle', 'tone.calm.surface'], modes: ['light', 'light-high'], why: 'Açık modda ana rengin açık tonu sakin yüzeydir' },
  {
    ids: ['fill.primary.subtle', 'fill.info.subtle', 'fill.danger.subtle', 'tone.welcome.surface'],
    modes: ['dark', 'dark-high'],
    why: 'Koyu modda sakin zemin tektir. Kırmızı yoktur: silme işini ikon ve kelime anlatır',
  },
];

const surface = /^(tone\..+\.surface|fill\..+\.subtle)$/;

for (const brand of brandIds()) test(`${brand}: aynı modda iki farklı yüzey tonu birbirinden ayrılır`, async () => {
  const table = await loadTokens({ brand });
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
  assert.deepEqual(
    same.filter(({ why }) => !used.has(why)).map(({ why }) => why),
    [],
    'listede artık aynı olmayan bir satır var',
  );
});

for (const brand of brandIds()) test(`${brand}: haber kutusunda ikonun yastığı kutunun zemininden ayrılır`, async () => {
  const table = await loadTokens({ brand });
  const at = (id: string, mode: ColorMode) => {
    const token = table.tokens.find((one) => one.id === id);
    assert.ok(token, `${id} yok`);
    return new Color(hexOf(token.values[`${mode}|child`] as Parameters<typeof hexOf>[0]));
  };
  // Hangi tonun hangi kutuda durabildiği tiplerden gelir: `neutral` yalnızca Toast'ta, `danger` yalnızca Alert ve Banner'dadır.
  const boxes: Record<string, string[]> = {
    info: ['alert.fill', 'banner.fill', 'toast.fill'],
    correct: ['alert.fill', 'banner.fill', 'toast.fill'],
    'not-yet': ['alert.fill', 'banner.fill', 'toast.fill'],
    danger: ['alert.fill', 'banner.fill'],
    neutral: ['toast.fill'],
  };
  const problems = colorModes.flatMap((mode) =>
    Object.entries(boxes).flatMap(([tone, fills]) =>
      fills.flatMap((fill) => {
        const difference = at(`notice.cushion.${tone}`, mode).deltaE(at(fill, mode), 'OK');
        return difference >= enough ? [] : [`${mode}: notice.cushion.${tone} ile ${fill} arasında ${difference.toFixed(4)}, en az ${enough} olmalı`];
      }),
    ),
  );
  assert.deepEqual(problems, []);
});
