import type { CommonProps, FieldStatus, TextContent } from './shared.ts';

/** Alanın sonucu: ikon ve cümle. Sonradan gelince okunur. Kendi alanını kuran içindir; hazır alanda `message` kullanılır. */
export interface FieldMessageProps extends CommonProps {
  /** Ne olduğu ve ne yapılacağı. Boşken de çizilir: sonra gelen cümle ancak böyle duyurulur. */
  children?: TextContent | undefined;
  /** Kimliği. Kontrol onu `aria-describedby` ile gösterir. */
  id?: string | undefined;
  /**
   * Sonuç. Hata yetişkinde `danger`, çocukta `not-yet` olur.
   * @default 'default'
   */
  status?: FieldStatus | undefined;
}
