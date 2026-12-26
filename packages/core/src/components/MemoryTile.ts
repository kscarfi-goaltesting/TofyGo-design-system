import type { WordName } from '@ds/art';
import type { MemoryCardStatus } from '../logic/memory-game.ts';
import type { CommonProps, ImageSource, Place } from './shared.ts';

export const memoryTileSizes = ['md', 'lg'] as const;
export type MemoryTileSize = (typeof memoryTileSizes)[number];

/** Hafıza oyununun taşı. Eşleşen çift açık kalır. */
export interface MemoryTileProps extends CommonProps {
  /** Taşın kelimesi. Kapalıyken söylenmez. */
  text: string;
  /** Verilirse yüzünde kelime yerine çizim durur. */
  word?: WordName | undefined;
  /** Yüzünde duran kendi görseliniz. */
  source?: ImageSource | undefined;
  /** Taşın yeri: `{ value: 3, total: 8 }`. Ekran okuyucu "Card 3 of 8" der. Kendi cümlenizi de verebilirsiniz. */
  position: Place | string;
  /** Kapalı, açık ya da eşi bulunmuş. */
  status: MemoryCardStatus;
  /** Kapalı taş çevrilince çalışır. Açık taş yeniden basılmaz. */
  onPress: () => void;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: MemoryTileSize | undefined;
}
