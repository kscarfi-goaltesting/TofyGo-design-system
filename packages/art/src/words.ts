import type { WordName } from './names.ts'

export interface Word {
  /** Çizimin altında duran kelime. */
  readonly en: string
  readonly tr: string
  /** Çizimin alt metni. Kelime zaten yazılıysa boş `alt` kullan; soruda cevabı söyletme. */
  readonly alt: string
}

export const words: Readonly<Record<WordName, Word>> = {
  apple: { en: 'apple', tr: 'elma', alt: 'A red apple.' },
  backpack: { en: 'backpack', tr: 'sırt çantası', alt: 'A purple backpack.' },
  ball: { en: 'ball', tr: 'top', alt: 'A football.' },
  bench: { en: 'bench', tr: 'bank', alt: 'A yellow bench.' },
  bicycle: { en: 'bicycle', tr: 'bisiklet', alt: 'A purple bicycle with a basket.' },
  boots: { en: 'boots', tr: 'çizme', alt: 'Yellow rain boots.' },
  bottle: { en: 'bottle', tr: 'matara', alt: 'A water bottle.' },
  bread: { en: 'bread', tr: 'ekmek', alt: 'A loaf of bread.' },
  bus: { en: 'bus', tr: 'otobüs', alt: 'A purple bus.' },
  camera: { en: 'camera', tr: 'fotoğraf makinesi', alt: 'A purple camera.' },
  cheese: { en: 'cheese', tr: 'peynir', alt: 'A piece of cheese.' },
  clock: { en: 'clock', tr: 'saat', alt: 'A purple alarm clock.' },
  flower: { en: 'flower', tr: 'çiçek', alt: 'A flower in a purple pot.' },
  hat: { en: 'hat', tr: 'şapka', alt: 'A yellow hat with a flower.' },
  'ice-cream': { en: 'ice cream', tr: 'dondurma', alt: 'An ice cream cone.' },
  key: { en: 'key', tr: 'anahtar', alt: 'A yellow key with a purple tag.' },
  lamp: { en: 'lamp', tr: 'sokak lambası', alt: 'A street lamp.' },
  letter: { en: 'letter', tr: 'mektup', alt: 'A letter with a heart.' },
  map: { en: 'map', tr: 'harita', alt: 'A folded map with a path.' },
  orange: { en: 'orange', tr: 'portakal', alt: 'Half an orange.' },
  suitcase: { en: 'suitcase', tr: 'valiz', alt: 'A purple suitcase.' },
  tea: { en: 'tea', tr: 'çay', alt: 'A cup of hot tea.' },
  ticket: { en: 'ticket', tr: 'bilet', alt: 'A train ticket.' },
  umbrella: { en: 'umbrella', tr: 'şemsiye', alt: 'A purple and yellow umbrella.' },
}
