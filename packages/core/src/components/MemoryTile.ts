import type { WordName } from '@tofygo/art';
import type { MemoryCardStatus } from '../logic/memory-game.ts';
import type { CommonProps, ImageSource } from './shared.ts';

export const memoryTileSizes = ['md', 'lg'] as const;
export type MemoryTileSize = (typeof memoryTileSizes)[number];

/** Hafıza oyununun taşı. Eşleşen çift açık kalır. */
export interface MemoryTileProps extends CommonProps {
  /** Taşın kelimesi. Kapalıyken söylenmez. */
  text: string;
  /** Verilirse yüzünde kelime yerine çizim durur. */
  word?: WordName | undefined;
  source?: ImageSource | undefined;
  /** Taşın yeri: "Card 3 of 8". */
  position: string;
  status: MemoryCardStatus;
  onPress: () => void;
  size?: MemoryTileSize | undefined;
}
