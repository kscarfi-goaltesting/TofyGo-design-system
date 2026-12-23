import type { ReactNode } from 'react';
import type { NavigationBarSize } from './NavigationBar.ts';
import type { CommonProps, NavigationItem } from './shared.ts';

/** iPad ve masaüstünde yan menü. */
export interface SideNavigationProps extends CommonProps {
  label?: string | undefined;
  items: readonly NavigationItem[];
  value: string;
  onChange?: ((id: string) => void) | undefined;
  /** Daraltılınca yalnızca ikonlar kalır; adları ipucu olarak açılır. */
  collapsed?: boolean | undefined;
  defaultCollapsed?: boolean | undefined;
  /** Verilirse daraltma butonu görünür. */
  onCollapsedChange?: ((collapsed: boolean) => void) | undefined;
  /** Üstte duran parça, çoğunlukla Logo. */
  header?: ReactNode | undefined;
  footer?: ReactNode | undefined;
  size?: NavigationBarSize | undefined;
}
