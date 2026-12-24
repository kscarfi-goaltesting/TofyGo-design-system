import type { TofyMotion } from '@tofygo/core';
import type { PawMotion, PawMotionInfo, TofyMotionInfo } from './types.ts';

// Bu dosyadaki süre ve kare sayılarını `test/manifest.test.ts` üretilen dosyalarla karşılaştırır.

const once = (file: string, duration: number, frames: number, stillFrame: number, rest: Pick<TofyMotionInfo, 'alt' | 'sound' | 'cues'>): TofyMotionInfo => ({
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
  hello: once('merhaba', 2200, 132, 46, {
    sound: 'tofy-hello',
    cues: [180],
    alt: { en: 'Tofy smiles and waves.', tr: 'Tofy gülümseyerek el sallıyor.' },
  }),
  'peek-in': once('giris', 2000, 120, 72, {
    cues: [],
    alt: { en: 'Tofy peeks over the edge.', tr: 'Tofy kenardan merakla bakıyor.' },
  }),
  breathe: loop('nefes', 4000, 240, 36, {
    cues: [],
    alt: { en: 'Tofy stands and smiles.', tr: 'Tofy ayakta duruyor, gülümsüyor.' },
  }),
  listen: loop('dinle', 2400, 144, 20, {
    cues: [],
    alt: { en: 'Tofy holds a paw to one ear.', tr: 'Tofy patisini kulağına koymuş, dinliyor.' },
  }),
  speak: loop('konus', 2400, 144, 62, {
    cues: [],
    alt: { en: 'Tofy is talking, paws open.', tr: 'Tofy patilerini açmış, konuşuyor.' },
  }),
  point: once('goster', 1900, 114, 42, {
    cues: [],
    alt: { en: 'Tofy points to one side.', tr: 'Tofy patisiyle yanı gösteriyor.' },
  }),
  correct: once('dogru', 900, 54, 20, {
    sound: 'tofy-correct',
    cues: [0],
    alt: { en: 'Tofy smiles with joy.', tr: 'Tofy sevinçle gülümsüyor.' },
  }),
  'not-yet': once('henuz-degil', 1500, 90, 48, {
    sound: 'tofy-not-yet',
    cues: [200],
    alt: { en: 'Tofy holds out a paw, smiling.', tr: 'Tofy gülümsüyor ve patisini uzatıyor.' },
  }),
  think: loop('dusun', 3200, 192, 54, {
    sound: 'tofy-think',
    cues: [0],
    alt: { en: 'Tofy thinks, paw on the chin.', tr: 'Tofy patisi çenesinde, düşünüyor.' },
  }),
  found: once('sasir', 1500, 90, 14, {
    sound: 'tofy-found',
    cues: [100],
    alt: { en: 'Tofy looks surprised and happy.', tr: 'Tofy şaşırmış ve sevinmiş.' },
  }),
  stamp: once('damga', 1900, 114, 54, {
    sound: 'stamp',
    cues: [320],
    alt: { en: 'Tofy presses a yellow paw print.', tr: 'Tofy sarı bir pati izi basıyor.' },
  }),
  'high-five': once('cak', 1900, 114, 72, {
    sound: 'tofy-high-five',
    cues: [1060],
    alt: { en: 'Tofy holds up a paw to high-five.', tr: 'Tofy pati çakmak için patisini kaldırmış.' },
  }),
  jump: once('zipla', 2200, 132, 36, {
    sound: 'tofy-jump',
    cues: [270],
    alt: { en: 'Tofy jumps with both paws up.', tr: 'Tofy iki patisi havada zıplıyor.' },
  }),
  walk: loop('yuru', 960, 60, 15, {
    sound: 'tofy-walk',
    cues: [58, 538],
    alt: { en: 'Tofy is walking.', tr: 'Tofy yürüyor.' },
  }),
  'pass-by': once('gecis', 2400, 144, 75, {
    sound: 'tofy-walk',
    cues: [48, 448, 848, 1248, 1648, 2048],
    alt: { en: 'Tofy walks past, leaving paw prints.', tr: 'Tofy iz bırakarak yürüyüp geçiyor.' },
  }),
  rest: loop('mola', 4000, 240, 84, {
    sound: 'tofy-rest',
    cues: [0],
    alt: { en: 'Tofy sits and rests, eyes closed.', tr: 'Tofy oturmuş, gözleri kapalı dinleniyor.' },
  }),
};

export const pawMotions: Record<PawMotion, PawMotionInfo> = {
  'paw-fill': { duration: 1400, loop: false, fps: 60, frames: 84, stillFrame: 84, cues: [200, 310, 420, 530, 1150] },
  'paw-loading': { duration: 2400, loop: true, fps: 60, frames: 144, stillFrame: 114, cues: [] },
  'stamp-press': { duration: 900, loop: false, fps: 60, frames: 54, stillFrame: 54, cues: [280] },
};
