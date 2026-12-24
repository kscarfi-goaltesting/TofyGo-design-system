import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const indicatorSizes = ['sm', 'md'] as const;
export type IndicatorSize = (typeof indicatorSizes)[number];

/** "Yeni bir şey var" noktası. Kırmızı değildir. */
export interface IndicatorProps extends CommonProps {
  /** Noktanın anlamı: "New stamp". Ekran okuyucu söyler. */
  label: string;
  /** Noktanın köşesinde durduğu parça. */
  children?: ReactNode | undefined;
  /** Sayı. 9'dan fazlası "9+" yazılır. Çocuk ekranında sayı kullanılmaz. */
  count?: number | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: IndicatorSize | undefined;
  /** Yeni bir şey yoksa `false`. Yer kaplamaya devam eder, sayfa kaymaz. */
  visible?: boolean | undefined;
}
