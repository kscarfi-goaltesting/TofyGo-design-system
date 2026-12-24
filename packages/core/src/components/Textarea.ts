import type { ContentLanguage, FieldProps } from './shared.ts';

export const textareaSizes = ['md', 'lg'] as const;
export type TextareaSize = (typeof textareaSizes)[number];

/** Birkaç satırlık yazı. İçerikle uzar. */
export interface TextareaProps extends FieldProps {
  /** Yazılan. Verilirse siz yönetirsiniz. */
  value?: string | undefined;
  /** İlk yazı. */
  defaultValue?: string | undefined;
  /** Her harfte yeni yazıyla çalışır. */
  onChange?: ((value: string) => void) | undefined;
  /** Alandan çıkınca, yazılanla çalışır. Uyarı yazarken değil burada gösterilir. */
  onBlur?: ((value: string) => void) | undefined;
  /** Boş alandaki örnek. Etiketin yerine geçmez. */
  placeholder?: string | undefined;
  /**
   * Boşken görünen satır sayısı.
   * @default 3
   */
  minRows?: number | undefined;
  /**
   * Bundan sonrası alanın içinde kayar.
   * @default 8
   */
  maxRows?: number | undefined;
  /** Sınır varsa kalan karakter yazıyla söylenir. */
  maxLength?: number | undefined;
  /** Yazılacak metnin dili. */
  lang?: ContentLanguage | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: TextareaSize | undefined;
}
