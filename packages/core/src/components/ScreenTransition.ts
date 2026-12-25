import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

/** Ekranlar pasaport sayfası gibi yana kayar. */
export interface ScreenTransitionProps extends CommonProps {
  /** Değişince geçiş oynar. */
  screenKey: string;
  /** Şimdiki ekran. */
  children: ReactNode;
  /** İleri mi, geri mi gidiliyor? */
  direction?: 'forward' | 'back' | undefined;
  /** `city`: yeni şehre geçerken karakter geçer, 2,4 saniye. */
  kind?: 'page' | 'city' | undefined;
  /** Geçiş bitince çalışır. */
  onEnd?: (() => void) | undefined;
}
