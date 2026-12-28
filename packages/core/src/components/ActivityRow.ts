import type { ReactNode } from 'react';
import type { IconData } from '@ds/icons';
import type { ListItemSize } from './ListItem.ts';
import type { CommonProps } from './shared.ts';

/** Yapılan bir iş: ne ve ne zaman. Sonuç kelimeyle yazılır. @adult */
export interface ActivityRowProps extends CommonProps {
  /** Ne yapıldı: "Listening in London". */
  title: string;
  /** Ne zaman: `<Timestamp value={at} />` ya da hazır yazı, "Today, 17:40". */
  time: ReactNode;
  /** Sonuç, kelimeyle: "8 of 10 words". */
  result?: string | undefined;
  /** Etkinliğin türünü gösteren ikon: `ListeningIcon`. */
  icon?: IconData | undefined;
  /** Verilirse satır buton olur ve ayrıntıyı açar. */
  onPress?: (() => void) | undefined;
  /** Verilirse satır bağlantı olur. */
  href?: string | undefined;
  /**
   * Boy. Aynı ad bütün bileşenlerde aynı basamaktır.
   * @default 'md'
   */
  size?: ListItemSize | undefined;
}
