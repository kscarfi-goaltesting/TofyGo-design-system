import type { ChoiceOption, FieldProps } from './shared.ts';

export const comboboxSizes = ['xs', 'sm', 'md', 'lg'] as const;
export type ComboboxSize = (typeof comboboxSizes)[number];

/** Uzun listede yazarak seçim. "istanbul" ve "İstanbul" aynı sonucu bulur. @adult */
export interface ComboboxProps extends FieldProps {
  options: readonly ChoiceOption[];
  value?: string | null | undefined;
  defaultValue?: string | null | undefined;
  onChange?: ((value: string | null) => void) | undefined;
  /** Yazdıkça. Liste sunucudan geliyorsa istek burada yapılır. */
  onSearch?: ((text: string) => void) | undefined;
  /** Seçenekler beklenirken `true`. */
  loading?: boolean | undefined;
  /** Sonuç yokken bir sonraki adım. */
  emptyMessage?: string | undefined;
  placeholder?: string | undefined;
  size?: ComboboxSize | undefined;
}
