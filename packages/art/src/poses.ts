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
  reading: { alt: 'Tofy reads a purple book.', altTr: 'Tofy mor bir kitap okuyor.', aspectRatio: 0.7312 },
  writing: { alt: 'Tofy writes with a yellow pencil.', altTr: 'Tofy sarı bir kalemle yazıyor.', aspectRatio: 0.681 },
  sign: { alt: 'Tofy holds a blank sign.', altTr: 'Tofy boş bir levha tutuyor.', aspectRatio: 0.6502 },
  istanbul: { alt: 'Tofy holds up a simit.', altTr: 'Tofy bir simit kaldırıyor.', aspectRatio: 0.8334 },
  london: { alt: 'Tofy holds a purple umbrella.', altTr: 'Tofy mor bir şemsiye tutuyor.', aspectRatio: 0.6768 },
  'new-york': { alt: 'Tofy holds a basketball.', altTr: 'Tofy bir basketbol topu tutuyor.', aspectRatio: 0.6851 },
  tokyo: { alt: 'Tofy holds a wrapped lunch.', altTr: 'Tofy bohçaya sarılı öğle yemeği tutuyor.', aspectRatio: 0.5748 },
}
