import type { ChoiceOption, FieldProps, ShapedProps } from './shared.ts';

export const comboboxSizes = ['xs', 'sm', 'md', 'lg'] as const;
export type ComboboxSize = (typeof comboboxSizes)[number];

/** Uzun listede yazarak seçim. "istanbul" ve "İstanbul" aynı sonucu bulur. @adult */
export interface ComboboxProps extends FieldProps, ShapedProps {
  /** Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür. İlk yüz eşleşme çizilir, gerisi yazınca bulunur. */
  options: readonly ChoiceOption[];
  /** Seçili seçeneğin değeri. Seçim yoksa `null`. */
  value?: string | null | undefined;
  /** İlk seçili değer. */
  defaultValue?: string | null | undefined;
  /** Seçim değişince değeriyle, silinince `null` ile çalışır. */
  onChange?: ((value: string | null) => void) | undefined;
  /** Yazdıkça. Liste sunucudan geliyorsa istek burada yapılır. */
  onSearch?: ((text: string) => void) | undefined;
  /** Seçenekler beklenirken `true`. */
  loading?: boolean | undefined;
  /** Sonuç yokken bir sonraki adım. */
  emptyMessage?: string | undefined;
  /** Boş alandaki örnek. Etiketin yerine geçmez. */
  placeholder?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: ComboboxSize | undefined;
}
