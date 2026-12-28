import type { ReactNode } from 'react';
import type { CommonProps, SpaceName } from './shared.ts';

export const gridItemWidths = ['xs', 'sm', 'md', 'lg'] as const;
export type GridItemWidth = (typeof gridItemWidths)[number];

/** Eşit genişlikte kartlar. Sütun sayısını kabın genişliği belirler. */
export interface GridProps extends CommonProps {
  /** Izgaraya dizilen öğeler. */
  children: ReactNode;
  /** Bir parçanın en küçük genişliği: 128, 160, 240 ya da 320 px. */
  itemWidth?: GridItemWidth | undefined;
  /** Geniş kapta bile bundan fazla sütun olmaz. */
  maxColumns?: number | undefined;
  /** Satırların da sütunların da arasına aynı boşluk girer. */
  gap?: SpaceName | undefined;
}
