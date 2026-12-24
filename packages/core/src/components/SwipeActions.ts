import type { ReactNode } from 'react';
import type { IconData } from '@tofygo/icons';
import type { CommonProps } from './shared.ts';

export interface SwipeAction {
  /** Değişmeyen kimlik. */
  id: string;
  /** Butonun yazısı. */
  label: string;
  /** `@tofygo/icons` içinden bir ikon: `icon={ListenIcon}`. */
  icon: IconData;
  /** Butona basılınca çalışır. Kaydırmak tek başına iş yapmaz. */
  onPress: () => void;
  /** `critical` silme içindir. */
  tone?: 'default' | 'critical' | undefined;
}

/** Yalnızca native. Satırı kaydırınca çıkan işler. Aynı işler satırdaki menü butonunda da bulunur. @adult */
export interface SwipeActionsProps extends CommonProps {
  /** Kaydırılan satır. */
  children: ReactNode;
  /** En fazla iki iş. */
  actions: readonly SwipeAction[];
  /** Menü butonunun adı: "Actions for Deniz". */
  menuLabel: string;
}
