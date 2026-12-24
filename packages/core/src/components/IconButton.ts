import type { IconData } from '@tofygo/icons';
import type { ButtonVariant } from './Button.ts';
import type { CommonProps, ControlSize } from './shared.ts';

/** Yazısız buton. Çocuk ekranında yalnızca kapat, geri ve dinle içindir. */
export interface IconButtonProps extends CommonProps {
  /** `@tofygo/icons` içinden bir ikon: `icon={ListenIcon}`. */
  icon: IconData;
  /** Butonun adı. Görünmez, ekran okuyucu ve sesle kullanım için zorunludur. */
  label: string;
  /** Basılınca çalışır. */
  onPress?: (() => void) | undefined;
  /** Görünüşü. Çocuk ekranında yazısız ikon yalnızca kapat, geri ve dinle için kullanılır. */
  variant?: ButtonVariant | undefined;
  /**
   * Yükseklik ve genişlik: 32, 40, 48, 56, 64 px. Dokunma alanı her boyda en az 48 px'tir.
   * @default child 'lg', adult 'md'
   */
  size?: ControlSize | undefined;
  /** Köşe yerine tam yuvarlak. */
  round?: boolean | undefined;
  /** Verilirse buton açılıp kapanan bir seçim olur. */
  selected?: boolean | undefined;
  /** Seçiliyken görünen ikon. Seçim yalnızca renkle anlatılmaz. */
  selectedIcon?: IconData | undefined;
  /** Sürerken ikonun kendi hareketi döner. */
  playing?: boolean | undefined;
  /** İş sürerken `true`. İkonun yerinde bekleme işareti durur, buton basılmaz. */
  loading?: boolean | undefined;
  /** Dokununca çalan efekt. Bir önceki ekrana dönen butonda `back`. */
  sound?: 'tap' | 'back' | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
