import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

/** Tek bir açılıp kapanan parça: "Show more". */
export interface CollapsibleProps extends CommonProps {
  /** Kapalıyken butonun yazısı. */
  label: string;
  /** Açıkken butonun yazısı. Verilmezse aynı kalır. */
  openLabel?: string | undefined;
  /** Açılınca görünen içerik. */
  children: ReactNode;
  /** Açık mı? Verilirse siz yönetirsiniz. */
  open?: boolean | undefined;
  /** İlk hâli açık olsun mu? Sonrasını bileşen kendisi yönetir. */
  defaultOpen?: boolean | undefined;
  /** Açılınca `true`, kapanınca `false` ile çalışır. */
  onOpenChange?: ((open: boolean) => void) | undefined;
}
