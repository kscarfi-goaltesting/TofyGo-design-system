import type { PoseName } from './names.ts'

export interface Pose {
  readonly alt: string
  readonly altTr: string
  /** Genişlik / yükseklik. */
  readonly aspectRatio: number
}

/** Tofy'nin duran pozları. Hareketli Tofy `@tofygo/motion` içindedir. */
export const poses: Readonly<Record<PoseName, Pose>> = {
  passport: { alt: 'Tofy holds out a purple passport.', altTr: 'Tofy mor bir pasaport uzatıyor.', aspectRatio: 0.6836 },
  suitcase: { alt: 'Tofy packs a purple suitcase.', altTr: 'Tofy mor bir valiz hazırlıyor.', aspectRatio: 1.0109 },
  map: { alt: 'Tofy looks at a map.', altTr: 'Tofy haritaya bakıyor.', aspectRatio: 0.7137 },
  waiting: { alt: 'Tofy sits and looks up.', altTr: 'Tofy oturmuş, yukarı bakıyor.', aspectRatio: 0.7067 },
}
