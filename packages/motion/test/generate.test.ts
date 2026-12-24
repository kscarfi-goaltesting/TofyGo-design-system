/** Dosyalar elle değişmesin: aynı kaynaktan yeniden üretilen hareket, depodaki dosyayla bayt bayt aynıdır. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import type { TofyMotion } from '@tofygo/core';
import { packDotLottie } from '../build/dotlottie.ts';
import type { Motion } from '../build/ir.ts';
import { toLottie } from '../build/lottie.ts';
import { paws } from '../build/reference.ts';
import { liveSvg, stillSvg } from '../build/svg.ts';
import { buildTofy } from '../build/tofy.ts';
import { tofyMotions } from '../src/motions.ts';
import type { MotionManifest } from '../src/types.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string): Buffer => readFileSync(join(root, path));
const manifest = JSON.parse(read('manifest.json').toString()) as MotionManifest;

/** 16 hareketin hepsini üretmek iki dakika işlemci süresidir; burada her türden çabuk biri denenir: yandan, önden döngü, tek sefer. */
const quick: TofyMotion[] = ['walk', 'listen', 'correct'];
const makers: [string, () => Motion][] = [
  ...quick.map((name): [string, () => Motion] => [name, () => buildTofy(name, tofyMotions[name].file)]),
  ...Object.entries(paws),
];

for (const [name, make] of makers) {
  test(`${name} yeniden üretilince aynı dosya çıkıyor`, () => {
    const motion = make();
    const alt = manifest.motions.find((m) => m.name === name)!.alt.en;
    const json = JSON.stringify(toLottie(motion));
    assert.ok(json === read(`assets/lottie/${name}.json`).toString(), 'Lottie değişti: pnpm --filter @tofygo/motion generate');
    assert.ok(liveSvg(motion, alt) === read(`assets/svg/${name}.svg`).toString(), 'canlı SVG değişti');
    assert.ok(stillSvg(motion, alt) === read(`assets/still/${name}.svg`).toString(), 'duran SVG değişti');
    assert.ok(Buffer.from(packDotLottie(name, json, motion.loop)).equals(read(`assets/dotlottie/${name}.lottie`)), '.lottie değişti');
  });
}
