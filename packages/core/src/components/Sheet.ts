import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const sheetSizes = ['md', 'lg', 'full'] as const;
export type SheetSize = (typeof sheetSizes)[number];

/** Alttan açılan panel. Sürükleyerek de, butonla da kapanır. */
export interface SheetProps extends CommonProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string | undefined;
  children: ReactNode;
  /** Altta sabit duran butonlar. */
  actions?: ReactNode | undefined;
  /** En büyük yükseklik: ekranın yarısı, onda dokuzu ya da tamamı. */
  size?: SheetSize | undefined;
}
