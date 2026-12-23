import type { ReactNode } from 'react';
import type { IconData } from '@tofygo/icons';
import type { CommonProps, NamedProps } from './shared.ts';

export const listItemSizes = ['sm', 'md', 'lg'] as const;
export type ListItemSize = (typeof listItemSizes)[number];

/** Satırların kabı. Ekran okuyucu kaç satır olduğunu söyler. */
export interface ListProps extends CommonProps {
  children: ReactNode;
  /** Listenin adı. Üstünde başlık varsa aynısı verilir. */
  label?: string | undefined;
  /** Satırların arasına süs çizgisi koyar. */
  divided?: boolean | undefined;
}

/** Tek satır, tek iş. Satırın tamamı dokunulur. */
export interface ListItemProps extends CommonProps, NamedProps {
  title: string;
  description?: string | undefined;
  icon?: IconData | undefined;
  /** İkonun yerine duran parça: Avatar, Image, Stamp. */
  leading?: ReactNode | undefined;
  /** Sondaki bilgi: Badge, sayı. Dokunulan satırda ok kendiliğinden gelir. */
  trailing?: ReactNode | undefined;
  onPress?: (() => void) | undefined;
  /** Yalnızca web: satır bağlantı olur. */
  href?: string | undefined;
  selected?: boolean | undefined;
  disabled?: boolean | undefined;
  /** Yükseklik kontrollerle aynıdır: 40, 48, 56 px. Açıklama varsa uzar. */
  size?: ListItemSize | undefined;
}
