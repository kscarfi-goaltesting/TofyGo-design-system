import type { IconData } from '@tofygo/icons';
import type { ListItemSize } from './ListItem.ts';
import type { CommonProps } from './shared.ts';

/** Yapılan bir iş: ne ve ne zaman. Sonuç kelimeyle yazılır. @adult */
export interface ActivityRowProps extends CommonProps {
  /** Ne yapıldı: "Listening in London". */
  title: string;
  /** Ne zaman: "Today, 17:40". */
  time: string;
  /** Sonuç, kelimeyle: "8 of 10 words". */
  result?: string | undefined;
  icon?: IconData | undefined;
  onPress?: (() => void) | undefined;
  href?: string | undefined;
  size?: ListItemSize | undefined;
}
