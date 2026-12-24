import type { ReactNode } from 'react';
import type { IconData } from '@tofygo/icons';
import type { CommonProps, NamedProps } from './shared.ts';

export const listItemSizes = ['sm', 'md', 'lg'] as const;
export type ListItemSize = (typeof listItemSizes)[number];

/** Satırların kabı. Ekran okuyucu kaç satır olduğunu söyler. */
export interface ListProps extends CommonProps {
  /** `ListItem` satırları. */
  children: ReactNode;
  /** Listenin adı. Üstünde başlık varsa aynısı verilir. */
  label?: string | undefined;
  /** Satırların arasına süs çizgisi koyar. */
  divided?: boolean | undefined;
}

/** Tek satır, tek iş. Satırın tamamı dokunulur. */
export interface ListItemProps extends CommonProps, NamedProps {
  /** Satırın adı. */
  title: string;
  /** Adın altındaki kısa açıklama. */
  description?: string | undefined;
  /** Satırın başındaki ikon. */
  icon?: IconData | undefined;
  /** İkonun yerine duran parça: Avatar, Image, Stamp. */
  leading?: ReactNode | undefined;
  /**
   * Sondaki bilgi: Badge, sayı. Dokunulan satırda ok kendiliğinden gelir.
   * Basılan satır ekran okuyucuda tek öğedir: buraya konan buton ya da Switch'e ulaşılmaz.
   */
  trailing?: ReactNode | undefined;
  /** Verilirse satır buton olur. */
  onPress?: (() => void) | undefined;
  /** Yalnızca web: satır bağlantı olur. */
  href?: string | undefined;
  /** Seçili mi? */
  selected?: boolean | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
  /**
   * Yükseklik kontrollerle aynıdır: 40, 48, 56 px. Açıklama varsa uzar.
   * @default child 'lg', adult 'md'
   */
  size?: ListItemSize | undefined;
}
