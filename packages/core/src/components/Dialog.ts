import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const dialogSizes = ['sm', 'md', 'lg'] as const;
export type DialogSize = (typeof dialogSizes)[number];

/** Karar isteyen pencere. Çocukta "Are you sure?" için kullanılmaz. */
export interface DialogProps extends CommonProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pencerenin adı. Açılınca okunur. */
  title: string;
  description?: string | undefined;
  children?: ReactNode | undefined;
  /** Alttaki butonlar. Ana buton sonda durur. */
  actions?: ReactNode | undefined;
  /** Genişlik: 400, 560 ya da 720 px. Dar kapta ekranın altına yaslanır. */
  size?: DialogSize | undefined;
  /** `false` ise dışarı dokununca kapanmaz. Kapatma butonu ve Esc her zaman çalışır. */
  closeOnOutsidePress?: boolean | undefined;
}
