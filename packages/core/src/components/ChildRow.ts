import type { AvatarProps } from './Avatar.ts';
import type { ListItemSize } from './ListItem.ts';
import type { CommonProps } from './shared.ts';

/** Çocuğun satırı: adı ve son yaptığı iş. Sıralama ve karşılaştırma yoktur. @adult */
export interface ChildRowProps extends CommonProps {
  /** Ebeveynin ya da öğretmenin yazdığı ad. */
  name: string;
  /** Son yapılan iş: "Finished London, yesterday". */
  activity: string;
  avatar?: Pick<AvatarProps, 'ink' | 'city' | 'item'> | undefined;
  onPress?: (() => void) | undefined;
  /** Yalnızca web: satır bağlantı olur. */
  href?: string | undefined;
  selected?: boolean | undefined;
  disabled?: boolean | undefined;
  size?: ListItemSize | undefined;
}
