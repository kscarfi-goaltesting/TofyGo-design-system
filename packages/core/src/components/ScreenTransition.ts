import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

/** Ekranlar pasaport sayfası gibi yana kayar. Uygulamanın kapağı açılırken ve gün biterken kendi hareketi vardır. */
export interface ScreenTransitionProps extends CommonProps {
  /** Değişince geçiş oynar. */
  screenKey: string;
  /** Şimdiki ekran. */
  children: ReactNode;
  /** İleri mi, geri mi gidiliyor? */
  direction?: 'forward' | 'back' | undefined;
  /**
   * `city`: yeni şehre geçerken karakter geçer, 2,4 saniye. `cover`: karakterin uzattığı pasaport büyür ve açılır, yeni ekran altından çıkar.
   * `night`: gün biterken gece ekrandaki izden büyür. Pasaport ya da amblem yoksa yeni ekran 150 ms'de belirir.
   * @default 'page'
   */
  kind?: 'page' | 'city' | 'cover' | 'night' | undefined;
  /** Geçiş bitince çalışır. */
  onEnd?: (() => void) | undefined;
}
