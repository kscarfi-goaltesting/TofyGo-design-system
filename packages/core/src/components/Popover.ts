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
  /** İçinde ne olduğu: "Suitcase". Panelin başlığı olarak durur, açılınca okunur. */
  title: string;
  /** Kutunun içeriği. */
  children: ReactNode;
  /** Açık mı? Verilirse siz yönetirsiniz. */
  open?: boolean | undefined;
  /** İlk hâli açık olsun mu? Sonrasını bileşen kendisi yönetir. */
  defaultOpen?: boolean | undefined;
  /** Açılınca `true`, kapanınca `false` ile çalışır. */
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** İstenen yön. Sığmazsa kendisi değiştirir. */
  placement?: Placement | undefined;
  /** Genişlik: 280 ya da 360 px. */
  size?: PopoverSize | undefined;
}
