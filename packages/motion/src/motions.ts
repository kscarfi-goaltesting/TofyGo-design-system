import type { TofyMotion } from '@tofygo/core';
import type { PawMotion, PawMotionInfo, TofyMotionInfo } from './types.ts';

// Bu dosyadaki süre ve kare sayılarını `test/manifest.test.ts` üretilen dosyalarla karşılaştırır.

const once = (file: string, duration: number, frames: number, stillFrame: number, rest: Pick<TofyMotionInfo, 'alt' | 'sound'>): TofyMotionInfo => ({
  file,
  duration,
  loop: false,
  fps: (frames * 1000) / duration,
  frames,
  stillFrame,
  ...rest,
});
const loop = (...args: Parameters<typeof once>): TofyMotionInfo => ({ ...once(...args), loop: true });

export const tofyMotions: Record<TofyMotion, TofyMotionInfo> = {
  hello: once('merhaba', 2200, 132, 45.6, {
    sound: 'tofy-hello',
    alt: { en: 'Tofy waves hello.', tr: 'Tofy el sallıyor.' },
  }),
  'peek-in': once('giris', 2000, 120, 72, {
    alt: { en: 'Tofy peeks over the edge.', tr: 'Tofy kenardan başını uzatıyor.' },
  }),
  breathe: loop('nefes', 4000, 240, 36, {
    alt: { en: 'Tofy stands and smiles.', tr: 'Tofy gülümseyerek duruyor.' },
  }),
  listen: loop('dinle', 2400, 144, 19.8, {
    alt: { en: 'Tofy holds a paw to one ear.', tr: 'Tofy patisini kulağına götürmüş dinliyor.' },
  }),
  speak: loop('konus', 2400, 144, 62.4, {
    alt: { en: 'Tofy is talking.', tr: 'Tofy konuşuyor.' },
  }),
  point: once('goster', 1900, 114, 42, {
    alt: { en: 'Tofy points to the next step.', tr: 'Tofy sıradaki adımı gösteriyor.' },
  }),
  correct: once('dogru', 900, 54, 19.8, {
    sound: 'tofy-correct',
    alt: { en: 'Tofy says yes with both paws up.', tr: 'Tofy iki patisini kaldırıp evet diyor.' },
  }),
  'not-yet': once('henuz-degil', 1500, 90, 48, {
    sound: 'tofy-not-yet',
    alt: { en: 'Tofy leans in and holds out a paw.', tr: 'Tofy eğilip patisini uzatıyor.' },
  }),
  think: loop('dusun', 3200, 192, 54, {
    sound: 'tofy-think',
    alt: { en: 'Tofy thinks with a paw on the chin.', tr: 'Tofy patisi çenesinde düşünüyor.' },
  }),
  found: once('sasir', 1500, 90, 14.4, {
    sound: 'tofy-found',
    alt: { en: 'Tofy jumps with surprise.', tr: 'Tofy şaşırıp hopluyor.' },
  }),
  stamp: once('damga', 1900, 114, 54, {
    sound: 'stamp',
    alt: { en: 'Tofy leaves a yellow paw print.', tr: 'Tofy sarı bir pati izi bırakıyor.' },
  }),
  'high-five': once('cak', 1900, 114, 72, {
    sound: 'tofy-high-five',
    alt: { en: 'Tofy gives a high five.', tr: 'Tofy pati çakıyor.' },
  }),
  jump: once('zipla', 2200, 132, 36, {
    sound: 'tofy-jump',
    alt: { en: 'Tofy jumps with both paws up.', tr: 'Tofy iki patisi havada zıplıyor.' },
  }),
  walk: loop('yuru', 960, 60, 15, {
    sound: 'tofy-walk',
    alt: { en: 'Tofy walks to the right.', tr: 'Tofy sağa doğru yürüyor.' },
  }),
  'pass-by': once('gecis', 2400, 144, 75, {
    sound: 'tofy-walk',
    alt: { en: 'Tofy walks past.', tr: 'Tofy yürüyerek geçiyor.' },
  }),
  rest: loop('mola', 4000, 240, 84, {
    sound: 'tofy-rest',
    alt: { en: 'Tofy sits and rests, eyes closed.', tr: 'Tofy gözleri kapalı oturup dinleniyor.' },
  }),
};

export const pawMotions: Record<PawMotion, PawMotionInfo> = {
  'paw-fill': { duration: 900, loop: false, fps: 60, frames: 54, stillFrame: 54 },
  'paw-loading': { duration: 2400, loop: true, fps: 60, frames: 144, stillFrame: 60 },
  'stamp-press': { duration: 900, loop: false, fps: 60, frames: 54, stillFrame: 54 },
};
