import type { ButtonVariant } from './Button.ts';
import type { CommonProps, ControlSize, ShapedProps } from './shared.ts';

/** Kısa bir yazıyı panoya alır: sınıf kodu, bağlantı. Kopyalandığını kendisi söyler, ayrıca Toast gerekmez. @adult */
export interface CopyButtonProps extends CommonProps, ShapedProps {
  /** Panoya yazılan metin. */
  value: string;
  /** Neyin kopyalandığı: "Copy class code". Yazısız hâlinde ekran okuyucu söyler. */
  label: string;
  /** Yazı görünmesin, yalnızca ikon kalsın. Kopyalanan şey hemen yanında yazıyorsa. */
  iconOnly?: boolean | undefined;
  /** `secondary` çerçeveli durur. `quiet` kopyalanan şeyin satırında, zeminsiz. */
  variant?: Extract<ButtonVariant, 'secondary' | 'quiet'> | undefined;
  /**
   * Yükseklik: 32, 40, 48, 56, 64 px.
   * @default 'md'
   */
  size?: ControlSize | undefined;
  /** Metin panoya geçince çalışır. Panoya yazılamazsa çalışmaz. */
  onCopied?: (() => void) | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
