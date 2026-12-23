import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

/** Yana kayan parçalar. Kendiliğinden ilerlemez, önceki ve sonraki butonu vardır. */
export interface CarouselProps extends CommonProps {
  /** Neyin dizisi: "Cities". */
  label: string;
  items: readonly { id: string; label: string; content: ReactNode }[];
  /** Öndeki parça, 0'dan başlar. */
  value?: number | undefined;
  defaultValue?: number | undefined;
  onChange?: ((index: number) => void) | undefined;
}
