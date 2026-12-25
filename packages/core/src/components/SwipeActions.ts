import type { ReactNode } from 'react';
import type { IconData } from '@ds/icons';
import type { CommonProps } from './shared.ts';

export interface SwipeAction {
  /** Değişmeyen kimlik. */
  id: string;
  /** Butonun yazısı. */
  label: string;
  /** `@ds/icons` içinden bir ikon: `icon={ListenIcon}`. */
  icon: IconData;
  /** Butona basılınca çalışır. Kaydırmak tek başına iş yapmaz. */
  onPress: () => void;
  /** `danger` silme içindir. */
  tone?: 'default' | 'danger' | undefined;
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
