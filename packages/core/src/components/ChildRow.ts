import type { AvatarProps } from './Avatar.ts';
import type { ListItemSize } from './ListItem.ts';
import type { CommonProps } from './shared.ts';

/** Çocuğun satırı: adı ve son yaptığı iş. Sıralama ve karşılaştırma yoktur. @adult */
export interface ChildRowProps extends CommonProps {
  /** Ebeveynin ya da öğretmenin yazdığı ad. */
  name: string;
  /** Son yapılan iş: "Finished London, yesterday". */
  activity: string;
  /** Çocuğun küçük resmi: renk, şehir ya da eşya. Fotoğraf kullanılmaz. */
  avatar?: Pick<AvatarProps, 'color' | 'city' | 'item'> | undefined;
  /** Verilirse satır buton olur. */
  onPress?: (() => void) | undefined;
  /** Yalnızca web: satır bağlantı olur. */
  href?: string | undefined;
  /** Verilirse satır seçilebilir olur. Seçilince zemini dolar, sonunda tik belirir. */
  selected?: boolean | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
  /**
   * Boy. Aynı ad bütün bileşenlerde aynı basamaktır.
   * @default 'md'
   */
  size?: ListItemSize | undefined;
}
