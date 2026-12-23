import type { ReactElement } from 'react';
import type { CommonProps, MenuEntry } from './shared.ts';

export const menuSizes = ['sm', 'md'] as const;
export type MenuSize = (typeof menuSizes)[number];

/** Bir butondan açılan işler listesi. @adult */
export interface DropdownMenuProps extends CommonProps {
  /** Menüyü açan Button ya da IconButton. */
  trigger: ReactElement;
  /** Menünün adı: "Report actions". */
  label: string;
  /** Silme maddesi en sonda durur. */
  items: readonly MenuEntry[];
  open?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  size?: MenuSize | undefined;
}
