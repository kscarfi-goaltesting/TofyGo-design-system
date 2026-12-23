/** Tofy'nin 16 hareketi. Dosya adı markanındır, prop değeri İngilizcedir (docs/decisions/0011). */
export const tofyMotionFiles = {
  hello: 'merhaba',
  'peek-in': 'giris',
  breathe: 'nefes',
  listen: 'dinle',
  speak: 'konus',
  point: 'goster',
  correct: 'dogru',
  'not-yet': 'henuz-degil',
  think: 'dusun',
  found: 'sasir',
  stamp: 'damga',
  'high-five': 'cak',
  jump: 'zipla',
  walk: 'yuru',
  'pass-by': 'gecis',
  rest: 'mola',
} as const;

export type TofyMotion = keyof typeof tofyMotionFiles;
export const tofyMotionNames = Object.keys(tofyMotionFiles) as TofyMotion[];
