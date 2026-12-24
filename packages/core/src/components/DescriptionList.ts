import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const descriptionListSizes = ['sm', 'md'] as const;
export type DescriptionListSize = (typeof descriptionListSizes)[number];

/** Ad ve değer çiftleri. Dar kapta alt alta iner. @adult */
export interface DescriptionListProps extends CommonProps {
  /** `description` yoksa `null` verilir. */
  items: readonly { id: string; term: string; description: ReactNode | null }[];
  /** Değer yoksa yazılan. Verilmezse "Not added yet". */
  emptyText?: string | undefined;
  /** `sm` yoğun ekranda: değer de yardımcı yazı boyundadır. */
  size?: DescriptionListSize | undefined;
}
