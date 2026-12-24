import type { IconData } from '@tofygo/icons';
import type { ButtonVariant } from './Button.ts';
import type { CommonProps, ControlSize } from './shared.ts';

/** Yazısız buton. Çocuk ekranında yalnızca kapat, geri ve dinle içindir. */
export interface IconButtonProps extends CommonProps {
  icon: IconData;
  /** Butonun adı. Görünmez, ekran okuyucu ve sesle kullanım için zorunludur. */
  label: string;
  onPress?: (() => void) | undefined;
  variant?: ButtonVariant | undefined;
  /** Dokunma alanı her boyda en az 48 px'tir. */
  size?: ControlSize | undefined;
  /** Köşe yerine tam yuvarlak. */
  round?: boolean | undefined;
  /** Verilirse buton açılıp kapanan bir seçim olur. */
  selected?: boolean | undefined;
  /** Seçiliyken görünen ikon. Seçim yalnızca renkle anlatılmaz. */
  selectedIcon?: IconData | undefined;
  /** Sürerken ikonun kendi hareketi döner. */
  playing?: boolean | undefined;
  loading?: boolean | undefined;
  /** Dokununca çalan efekt. Bir önceki ekrana dönen butonda `back`. */
  sound?: 'tap' | 'back' | undefined;
  disabled?: boolean | undefined;
}
