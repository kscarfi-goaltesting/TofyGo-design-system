import type { ContentLanguage, FieldProps } from './shared.ts';

export const textareaSizes = ['md', 'lg'] as const;
export type TextareaSize = (typeof textareaSizes)[number];

/** Birkaç satırlık yazı. İçerikle uzar. */
export interface TextareaProps extends FieldProps {
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((value: string) => void) | undefined;
  placeholder?: string | undefined;
  /** Boşken görünen satır sayısı. */
  minRows?: number | undefined;
  /** Bundan sonrası alanın içinde kayar. */
  maxRows?: number | undefined;
  /** Sınır varsa kalan karakter yazıyla söylenir. */
  maxLength?: number | undefined;
  lang?: ContentLanguage | undefined;
  size?: TextareaSize | undefined;
}
