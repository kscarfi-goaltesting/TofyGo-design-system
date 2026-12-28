import type { WordName } from '@ds/art';
import type { CommonProps } from './shared.ts';

export const pagePreviewSizes = ['sm', 'md'] as const;
export type PagePreviewSize = (typeof pagePreviewSizes)[number];

/** Kesilecek kart. */
export interface PageCard {
  /** Karttaki kelime. */
  text: string;
  /** Kelimenin hazır çizimi: `ticket`. Markada bu çizim yoksa kartta yalnızca kelime yazar. */
  word?: WordName | undefined;
}

/**
 * Kâğıdın ilk yüzü. `cards`: kesilecek altı kelime kartı. `lines`: harf yazma çizgileri, her satırda bir harf.
 * `rounds`: boyanacak boş damga yerleri ve altlarında yazı çizgisi.
 */
export type PageFace = { kind: 'cards'; cards: readonly PageCard[] } | { kind: 'lines'; letters: readonly string[] } | { kind: 'rounds'; title: string };

/** Basılacak kâğıdın küçük resmi: ilk yüzü, beyaz kâğıtta. Temayla ve büyük yazıyla değişmez, kâğıt da değişmez. @adult */
export interface PagePreviewProps extends CommonProps {
  /** Kâğıtta ne olduğu, bir cümle. Ekran okuyucu yalnızca bunu okur. */
  label: string;
  /** İlk yüzde ne var? */
  face: PageFace;
  /** Kaç sayfa? Birden çoksa arkada ikinci kâğıdın kenarı görünür. */
  pages?: number | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: PagePreviewSize | undefined;
}
