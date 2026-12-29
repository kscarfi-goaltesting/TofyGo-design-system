import type { ReactNode } from 'react';
import type { IconData } from '@ds/icons';
import type { CommonProps, MessageTone, MessageVariant } from './shared.ts';

/** Sayfanın içinde duran bilgi. Karakter burada görünmez. */
export interface AlertProps extends CommonProps {
  /** Ne olduğu. İkonla birlikte anlamı taşır. */
  title: string;
  /** Ne yapılacağı, bir ya da iki cümle. */
  children?: ReactNode | undefined;
  /** Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur. */
  tone?: MessageTone | undefined;
  /**
   * Zemin. `neutral` her tonda aynı sakin zemindir, `tinted` zemini ve kenarı tonun rengine boyar. `danger` her zaman renklidir.
   * @default 'neutral'
   */
  variant?: MessageVariant | undefined;
  /** Verilmezse tonun kendi ikonu kullanılır. */
  icon?: IconData | undefined;
  /** Sorunu çözen tek buton ya da bağlantı. Kutunun içinde durur. */
  action?: ReactNode | undefined;
  /** Sonradan ortaya çıkıyorsa `true`: ekran okuyucu söyler, kutu yumuşak gelir ve gider. */
  live?: boolean | undefined;
}
