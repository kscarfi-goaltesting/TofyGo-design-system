import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

/** Yalnızca ekran okuyucunun okuduğu yazı. */
export interface VisuallyHiddenProps extends CommonProps {
  /** Yalnızca ekran okuyucunun okuduğu yazı. */
  children: ReactNode;
  /** Değiştikçe okunsun mu? `polite` sözün bitmesini bekler. */
  live?: 'off' | 'polite' | 'assertive' | undefined;
}
