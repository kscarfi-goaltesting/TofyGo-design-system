import type { CommonProps } from './shared.ts';

/** Süs çizgisi. Anlam taşımaz, ekran okuyucu onu atlar. */
export interface DividerProps extends CommonProps {
  /** Çizginin yönü. */
  orientation?: 'horizontal' | 'vertical' | undefined;
}
