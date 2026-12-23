import type { CommonProps } from './shared.ts';

export const searchFieldSizes = ['xs', 'sm', 'md', 'lg'] as const;
export type SearchFieldSize = (typeof searchFieldSizes)[number];

/** Arama alanı. Büyüteç ikonu ve silme butonu kendiliğinden gelir. */
export interface SearchFieldProps extends CommonProps {
  /** Aranan şey: "Search students". */
  label: string;
  /** Etiketi görünmez yapar. Büyüteç ikonu aramayı anlatır. */
  hideLabel?: boolean | undefined;
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((value: string) => void) | undefined;
  /** Enter'a basılınca. */
  onSubmit?: ((value: string) => void) | undefined;
  placeholder?: string | undefined;
  /** Sonuç beklenirken `true`. */
  loading?: boolean | undefined;
  /** Sonuç sayısı. Değişince ekran okuyucuya söylenir. Sıfırsa `emptyMessage` görünür. */
  resultCount?: number | undefined;
  /** Sonuç yokken bir sonraki adım: "No match. Try the first name." */
  emptyMessage?: string | undefined;
  size?: SearchFieldSize | undefined;
  disabled?: boolean | undefined;
}
