import type { IconData } from '@ds/icons';
import type { MomentName } from '../names/moments.ts';
import type { ButtonVariant } from './Button.ts';
import type { CommonProps, ControlSize, ShapedProps } from './shared.ts';

/** Yazısız buton. Çocuk ekranında yalnızca kapat, geri ve dinle içindir. `shape="pill"` onu daire yapar. */
export interface IconButtonProps extends CommonProps, ShapedProps {
  /** `@ds/icons` içinden bir ikon: `icon={ListenIcon}`. */
  icon: IconData;
  /** Butonun adı. Görünmez, ekran okuyucu ve sesle kullanım için zorunludur. */
  label: string;
  /** Dokununca, Enter ya da boşlukla çalışır. Kapalıyken ve yüklenirken çalışmaz. */
  onPress?: (() => void) | undefined;
  /** Görünüşü. Kırmızısı yoktur: silen iş neyi sildiğini yazıyla söyler, `Button` ya da menü satırı olur. */
  variant?: Exclude<ButtonVariant, 'danger'> | undefined;
  /**
   * Yükseklik ve genişlik: 32, 40, 48, 56, 64 px. Dokunma alanı her boyda en az 48 px'tir.
   * @default child 'lg', adult 'md'
   */
  size?: ControlSize | undefined;
  /** Verilirse buton açılıp kapanan bir seçim olur. */
  selected?: boolean | undefined;
  /** Seçiliyken görünen ikon. Seçim yalnızca renkle anlatılmaz. */
  selectedIcon?: IconData | undefined;
  /** Sürerken ikonun kendi hareketi döner. */
  playing?: boolean | undefined;
  /** İş sürerken `true`. İkonun yerinde bekleme işareti durur, buton basılmaz. */
  loading?: boolean | undefined;
  /**
   * Dokununca istenen an. Bir önceki ekrana dönen butonda `back`, duyulacak bir ses başlatan butonda `listen`.
   * @default 'tap'
   */
  moment?: MomentName | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
