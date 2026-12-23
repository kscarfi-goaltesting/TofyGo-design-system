import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

/** Ekranlar pasaport sayfası gibi yana kayar. */
export interface ScreenTransitionProps extends CommonProps {
  /** Değişince geçiş oynar. */
  screenKey: string;
  children: ReactNode;
  direction?: 'forward' | 'back' | undefined;
  /** `city`: yeni şehre geçerken Tofy geçer, 2,4 saniye. */
  kind?: 'page' | 'city' | undefined;
  onEnd?: (() => void) | undefined;
}
