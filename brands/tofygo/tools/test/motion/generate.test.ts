/** Dosyalar elle değişmesin: aynı kaynaktan yeniden çizilen hareket, marka klasöründeki dosyayla bayt bayt aynıdır. */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { outputOf } from '../../../../../packages/brand/build/write.ts';
import { toLottie } from '../../motion/lottie.ts';
import { brand, build, kit, measuresOf, motions, pick, textOf } from '../../motion/motions.ts';
import { LIFT, LIFTED, PRESS, PRESSED, SETTLE } from '../../motion/paw.ts';
import { liveSvg, stillSvg } from '../../motion/svg.ts';

/** 16 hareketin hepsini çizmek iki dakika işlemci süresidir; burada her türden çabuk biri denenir: yandan, önden döngü, tek sefer. */
for (const motion of pick(['walk', 'listen', 'correct', 'emblem-fill', 'emblem-loading', 'stamp-press'])) {
  test(`${motion.name} yeniden çizilince aynı dosya çıkıyor`, () => {
    const drawn = build(motion);
    assert.ok(JSON.stringify(toLottie(drawn)) === textOf(motion, 'lottie'), 'Lottie değişti: pnpm --filter @brand/tofygo-tools generate:motion');
    assert.ok(liveSvg(drawn, motion.alt.en) === textOf(motion, 'svg'), 'canlı SVG değişti');
    assert.ok(stillSvg(drawn, motion.alt.en) === textOf(motion, 'still'), 'duran SVG değişti');
    assert.deepEqual({ ...motion, ...measuresOf(drawn) }, motion, "JSON'daki ölçü değişti");
  });
}

test('marka klasöründe eksik ya da fazla hareket dosyası yok', () => {
  for (const folder of ['character', 'emblem'] as const) {
    const names = motions.filter((motion) => motion.folder === folder).map(({ name }) => name);
    for (const [kind, ...ends] of [['lottie', '.json'], ['svg', '.svg'], ['still', '.svg', '.png']] as const)
      assert.deepEqual(readdirSync(brand.path(folder, kind)).sort(), names.flatMap((name) => ends.map((end) => name + end)).sort(), `${folder}/${kind}`);
  }
});

test('pati izi bileşenlerle aynı hızda ve aynı boyda basar', async () => {
  const { getTokens } = (await import(join(outputOf(brand.id, 'tokens'), 'native.js'))) as typeof import('../../../../../packages/tokens/dist/native.js');
  const { motion, scale } = getTokens();
  assert.deepEqual([LIFT, PRESS, SETTLE], [motion.emblemLift.duration, motion.emblemPress.duration, motion.emblemSettle.duration]);
  assert.deepEqual([LIFTED, PRESSED], [scale.lifted * 100, scale.pressed * 100].map(Math.round));
});

const rig = join(kit, 'kaynak/src/rig');
test('iskelet marka deposundakinin birebir kopyası', { skip: existsSync(rig) ? false : 'Marka deposu bu makinede yok.' }, () => {
  const copy = join(import.meta.dirname, '../../motion/rig');
  for (const file of readdirSync(copy).filter((name) => name.endsWith('.mjs'))) assert.ok(readFileSync(join(copy, file)).equals(readFileSync(join(rig, file))), file);
});
