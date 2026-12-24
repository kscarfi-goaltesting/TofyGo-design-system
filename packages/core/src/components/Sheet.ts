import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const sheetSizes = ['md', 'lg', 'full'] as const;
export type SheetSize = (typeof sheetSizes)[number];

/** Alttan açılan panel. Sürükleyerek de, butonla da kapanır. */
export interface SheetProps extends CommonProps {
  /** Açık mı? Verilirse siz yönetirsiniz. */
  open: boolean;
  /** Açılınca `true`, kapanınca `false` ile çalışır. */
  onOpenChange: (open: boolean) => void;
  /** Panelin adı. Ekran okuyucu panel açılınca okur. */
  title: string;
  /** Başlığın altındaki kısa açıklama. */
  description?: string | undefined;
  /** Panelin içeriği. */
  children: ReactNode;
  /** Altta sabit duran butonlar. */
  actions?: ReactNode | undefined;
  /** En büyük yükseklik: ekranın yarısı, onda dokuzu ya da tamamı. */
  size?: SheetSize | undefined;
}
