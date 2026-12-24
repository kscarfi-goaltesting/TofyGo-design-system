import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

/** Yalnızca native. Odaktaki alan ve ana buton klavyenin altında kalmaz. */
export interface KeyboardAwareFormProps extends CommonProps {
  /** Form alanları. */
  children: ReactNode;
  /** Klavyenin üstünde duran parça, çoğunlukla ActionBar. */
  footer?: ReactNode | undefined;
}
