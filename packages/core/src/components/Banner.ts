import type { ReactNode } from 'react';
import type { IconData } from '@tofygo/icons';
import type { CommonProps, MessageTone } from './shared.ts';

/** Ekranın üstünde, bütün ekranı ilgilendiren haber. Satış için kullanılmaz. */
export interface BannerProps extends CommonProps {
  /** Haber, tek cümle. */
  title: string;
  /** İkinci cümle: ne yapılacağı. */
  description?: string | undefined;
  /** Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur. */
  tone?: MessageTone | undefined;
  /** `@tofygo/icons` içinden bir ikon: `icon={ListenIcon}`. */
  icon?: IconData | undefined;
  /** Tek buton ya da bağlantı. */
  action?: ReactNode | undefined;
  /** Verilirse kapatma butonu çıkar. */
  onClose?: (() => void) | undefined;
}
