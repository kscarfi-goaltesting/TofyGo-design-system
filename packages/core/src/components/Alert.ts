import type { ReactNode } from 'react';
import type { IconData } from '@tofygo/icons';
import type { CommonProps, MessageTone } from './shared.ts';

/** Sayfanın içinde duran bilgi. Tofy burada görünmez. */
export interface AlertProps extends CommonProps {
  /** Ne olduğu. İkonla birlikte anlamı taşır. */
  title: string;
  /** Ne yapılacağı, bir ya da iki cümle. */
  children?: ReactNode | undefined;
  tone?: MessageTone | undefined;
  icon?: IconData | undefined;
  /** Yapılacak iş. */
  action?: ReactNode | undefined;
  /** Sonradan ortaya çıkıyorsa `true`: ekran okuyucu söyler. */
  live?: boolean | undefined;
}
