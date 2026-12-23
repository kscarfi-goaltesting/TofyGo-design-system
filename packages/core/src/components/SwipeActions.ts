import type { ReactNode } from 'react';
import type { IconData } from '@tofygo/icons';
import type { CommonProps } from './shared.ts';

export interface SwipeAction {
  id: string;
  label: string;
  icon: IconData;
  onPress: () => void;
  /** `critical` silme içindir. */
  tone?: 'default' | 'critical' | undefined;
}

/** Yalnızca native. Satırı kaydırınca çıkan işler. Aynı işler satırdaki menü butonunda da bulunur. @adult */
export interface SwipeActionsProps extends CommonProps {
  children: ReactNode;
  /** En fazla iki iş. */
  actions: readonly SwipeAction[];
  /** Menü butonunun adı: "Actions for Deniz". */
  menuLabel: string;
}
