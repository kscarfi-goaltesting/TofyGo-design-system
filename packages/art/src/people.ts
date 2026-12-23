import type { NeighbourName } from './names.ts'

export interface Neighbour {
  readonly alt: string
  readonly altTr: string
}

/** Komşular: kimse kostüm giymez, herkes bir işin ortasındadır. */
export const neighbours: Readonly<Record<NeighbourName, Neighbour>> = {
  'child-on-bicycle': { alt: 'A child rides a bicycle.', altTr: 'Bisiklete binen bir çocuk.' },
  'father-and-child': { alt: 'A child sits on his father’s shoulders.', altTr: 'Babasının omzunda oturan bir çocuk.' },
  'girl-with-umbrella': {
    alt: 'A girl in a wheelchair holds an umbrella.',
    altTr: 'Tekerlekli sandalyede, elinde şemsiye olan bir kız.',
  },
  'grandfather-reading': { alt: 'A grandfather reads on a bench.', altTr: 'Bankta kitap okuyan bir dede.' },
  'grandmother-with-flowers': { alt: 'A grandmother waters a plant.', altTr: 'Çiçek sulayan bir nine.' },
  'teen-with-ball': { alt: 'A teenager holds a basketball.', altTr: 'Elinde basketbol topu olan bir genç.' },
  'woman-at-market': { alt: 'A woman counts coins at the market.', altTr: 'Pazarda para sayan bir kadın.' },
  'woman-with-bread': { alt: 'A woman carries bread.', altTr: 'Ekmek alan bir kadın.' },
}
