import type { ReactNode } from 'react';
import type { MenuSize } from './DropdownMenu.ts';
import type { CommonProps, MenuEntry } from './shared.ts';

/** Sağ tık ya da uzun basmayla açılan menü. Aynı işler görünen menü butonunda da bulunur. @adult */
export interface ContextMenuProps extends CommonProps {
  children: ReactNode;
  /** Menünün ve görünen butonun adı. */
  label: string;
  items: readonly MenuEntry[];
  size?: MenuSize | undefined;
}
