import type { CommonProps, ShapedProps } from './shared.ts';

export const searchFieldSizes = ['xs', 'sm', 'md', 'lg'] as const;
export type SearchFieldSize = (typeof searchFieldSizes)[number];

/** Arama alanı. Büyüteç ikonu ve silme butonu kendiliğinden gelir. */
export interface SearchFieldProps extends CommonProps, ShapedProps {
  /** Aranan şey: "Search students". */
  label: string;
  /** Etiketi görünmez yapar. Büyüteç ikonu aramayı anlatır. */
  hideLabel?: boolean | undefined;
  /** Aranan yazı. Verilirse siz yönetirsiniz. */
  value?: string | undefined;
  /** İlk yazı. */
  defaultValue?: string | undefined;
  /** Her harfte yeni yazıyla çalışır. */
  onChange?: ((value: string) => void) | undefined;
  /** Enter'a basılınca. */
  onSubmit?: ((value: string) => void) | undefined;
  /** Boş alandaki örnek. Etiketin yerine geçmez. */
  placeholder?: string | undefined;
  /** Sonuç beklenirken `true`. */
  loading?: boolean | undefined;
  /** Sonuç sayısı. Değişince ekran okuyucuya söylenir. Sıfırsa `emptyMessage` görünür. */
  resultCount?: number | undefined;
  /** Sonuç yokken bir sonraki adım: "No match. Try the first name." */
  emptyMessage?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: SearchFieldSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
