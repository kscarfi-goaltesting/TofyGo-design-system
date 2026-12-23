import type { CommonProps } from './shared.ts';

/** Süs çizgisi. Anlam taşımaz, ekran okuyucu onu atlar. */
export interface DividerProps extends CommonProps {
  orientation?: 'horizontal' | 'vertical' | undefined;
}
