import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const loadingStateSizes = ['md', 'lg'] as const;
export type LoadingStateSize = (typeof loadingStateSizes)[number];

/** Tam ekran bekleme. İlk saniye boş kalır, sekiz saniyeden sonra ne yapılabileceğini söyler. */
export interface LoadingStateProps extends CommonProps {
  /** Verilmezse "Packing…". */
  title?: string | undefined;
  /** Uzun beklemede görünen cümle. Verilmezse hazır cümle gelir. */
  longMessage?: string | undefined;
  /** Uzun beklemede görünen buton. */
  action?: ReactNode | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: LoadingStateSize | undefined;
  /** Belge ve görsel test için: saati beklemeden o hâli çizer. Ürün ekranında verilmez. */
  phase?: 'loading' | 'long' | undefined;
}
