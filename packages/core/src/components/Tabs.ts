import type { ReactNode } from 'react';
import type { IconData } from '@tofygo/icons';
import type { CommonProps } from './shared.ts';

export const tabsSizes = ['sm', 'md', 'lg'] as const;
export type TabsSize = (typeof tabsSizes)[number];

export interface TabItem {
  id: string;
  label: string;
  icon?: IconData | undefined;
  content: ReactNode;
  disabled?: boolean | undefined;
}

/** Aynı ekranda bölümler. Sığmayan sekme kayar, gizlenmez. */
export interface TabsProps extends CommonProps {
  /** Sekmelerin adı: "City skills". */
  label: string;
  tabs: readonly TabItem[];
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((id: string) => void) | undefined;
  size?: TabsSize | undefined;
}
