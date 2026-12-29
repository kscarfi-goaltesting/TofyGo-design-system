import type { ReactNode } from 'react';
import { badgeTones } from './Badge.ts';
import type { CommonProps } from './shared.ts';

export const indicatorSizes = ['sm', 'md'] as const;
export type IndicatorSize = (typeof indicatorSizes)[number];
/** Tonların adı ve anlamı Badge ile aynıdır. */
export const indicatorTones = badgeTones;
export type IndicatorTone = (typeof indicatorTones)[number];

/** "Yeni bir şey var" noktası. Rengi `tone` verir; kırmızı (`danger`) yalnızca yetişkinin ekranındadır. */
export interface IndicatorProps extends CommonProps {
  /** Noktanın anlamı: "New stamp". Ekran okuyucu söyler. */
  label: string;
  /** Noktanın köşesinde durduğu parça. */
  children?: ReactNode | undefined;
  /** Sayı. 9'dan fazlası "9+" yazılır. Çocuk ekranında sayı kullanılmaz. */
  count?: number | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: IndicatorSize | undefined;
  /**
   * Anlamı ve rengi. Renk tek başına anlatmaz: neyin yeni olduğunu `label` söyler.
   * @default 'primary'
   */
  tone?: IndicatorTone | undefined;
  /** Yeni bir şey yoksa `false`. Yer kaplamaya devam eder, sayfa kaymaz. */
  visible?: boolean | undefined;
}
