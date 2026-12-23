import type { ReactNode } from 'react';
import type { IconData } from '@tofygo/icons';
import type { CommonProps, MessageTone } from './shared.ts';

/** Ekranın üstünde, bütün ekranı ilgilendiren haber. Satış için kullanılmaz. */
export interface BannerProps extends CommonProps {
  title: string;
  description?: string | undefined;
  tone?: MessageTone | undefined;
  icon?: IconData | undefined;
  action?: ReactNode | undefined;
  /** Verilirse kapatma butonu çıkar. */
  onClose?: (() => void) | undefined;
}
