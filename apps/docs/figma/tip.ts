// Sahnenin okuduğu ağacın tipleri. Tarayıcıda koşan kodla Node'da koşan betikler bunu paylaşır.
import type { Combo, FigmaSpec } from './spec.ts';

export interface Raw {
  /** Kutu mu, yazı mı, ikon mu, çizim mi, slot mu */
  t: 'box' | 'text' | 'icon' | 'art' | 'slot' | 'copy';
  name: string;
  /** x, y, en, boy; kendi kökünün sol üstüne göre */
  box: [number, number, number, number];
  s: Record<string, string | number>;
  kids: Raw[];
  /** Yazının kendi eni */
  ink?: number;
  /** Yazının içindeki kod parçaları: başı ve sonu. */
  codes?: [number, number][];
  text?: string;
  of?: string;
  /** Büyütülmüş örneğin katı (%200 yazı) */
  zoom?: number;
  /** Çizimin açısı, derece */
  turn?: number;
  /** Kendi temasını taşıyan öğe */
  theme?: string;
  /** Kopyanın özellikleri */
  props?: Combo;
  data?: Record<string, string>;
  /** Yalnızca bu seçmeli prop verilince var olan parça. */
  only?: string;
  /** Seçmeli prop yokken başka olan iç pay: gerçek, `fine` ve `other` turunun değeri. */
  bare?: { key: string; side: 'left' | 'right'; pad: [number, number, number] }[];
}

export interface Tags { color: Record<string, string>; size: Record<string, number>; number: Record<string, number>; font: Record<string, number>; real: Record<string, number> }

export interface Capture {
  name: string;
  spec: Pick<FigmaSpec, 'axes' | 'states' | 'text' | 'icons' | 'arts' | 'slots' | 'target' | 'focus' | 'optionalText' | 'shown' | 'root'> & { kap?: string[]; widths?: Record<string, number> };
  combos: Combo[];
  /** Boyu verilen hâllerde kabın boyu. */
  heights: (number | undefined)[];
  plain: Raw[];
  /** Aynı hâller koyu temada: yalnızca renkleri okunur. */
  dark: Raw[];
  /** Kap 64 px genişken aynı ağaç: hangi parça büyüyor? */
  wider: Raw[];
  fine: Raw[];
  other: Raw[];
  coarse: Raw[];
  tags: Record<'fine' | 'other' | 'coarse', Tags>;
  /** Belge: numaralı parçaların parça çizimindeki yeri. */
  parts?: (Raw['box'] | null)[];
  rules?: string[];
  /** Görülen çizimler: kimliği ve SVG'si */
  drawings: Record<string, string>;
}
declare global {
  interface Window {
    failed?: string;
    about: () => Pick<Capture, 'spec' | 'combos'>;
    capture: () => Capture;
    /** Sahneyi öbür temada yeniden çizer. */
    paint: (theme: 'light' | 'dark') => void;
    ready: Promise<unknown>;
  }
}
