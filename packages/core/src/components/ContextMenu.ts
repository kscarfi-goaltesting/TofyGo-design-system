import type { ReactNode } from 'react';
import type { MenuSize } from './DropdownMenu.ts';
import type { CommonProps, MenuEntry } from './shared.ts';

/** Sağ tık ya da uzun basmayla açılan menü. Aynı işler görünen menü butonunda da bulunur. @adult */
export interface ContextMenuProps extends CommonProps {
  /** Üzerinde menü açılan parça. */
  children: ReactNode;
  /** Menünün ve görünen butonun adı. */
  label: string;
  /** Menüdeki işler, ayraçlar ve başlıklar. */
  items: readonly MenuEntry[];
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: MenuSize | undefined;
}
