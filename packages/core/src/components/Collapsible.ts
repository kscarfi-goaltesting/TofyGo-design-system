import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

/** Tek bir açılıp kapanan parça: "Show more". */
export interface CollapsibleProps extends CommonProps {
  /** Kapalıyken butonun yazısı. */
  label: string;
  /** Açıkken butonun yazısı. Verilmezse aynı kalır. */
  openLabel?: string | undefined;
  children: ReactNode;
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
}
