import type { ReactElement, ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const popoverSizes = ['sm', 'md'] as const;
export type PopoverSize = (typeof popoverSizes)[number];
export const placements = ['top', 'bottom', 'start', 'end'] as const;
export type Placement = (typeof placements)[number];

/** Bir butona bağlı küçük panel. Dar kapta alttan açılan panel olur. */
export interface PopoverProps extends CommonProps {
  /** Paneli açan Button, IconButton ya da Chip. */
  trigger: ReactElement;
  /** Panelin adı. Görünür başlıktır. */
  title: string;
  children: ReactNode;
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** İstenen yön. Sığmazsa kendisi değiştirir. */
  placement?: Placement | undefined;
  /** Genişlik: 280 ya da 360 px. */
  size?: PopoverSize | undefined;
}
