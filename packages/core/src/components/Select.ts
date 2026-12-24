import type { ChoiceOption, ControlSize, FieldProps } from './shared.ts';

/** Listeden bir seçim. Dar kapta liste alttan açılan panel olur. */
export interface SelectProps extends FieldProps {
  /** Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür. */
  options: readonly ChoiceOption[];
  /** Seçili değer. Seçim yoksa `null`. */
  value?: string | null | undefined;
  /** İlk seçili değer. */
  defaultValue?: string | null | undefined;
  /** Değer değişince yeni değerle çalışır. */
  onChange?: ((value: string) => void) | undefined;
  /** Seçim yokken: "Pick a city". */
  placeholder?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: ControlSize | undefined;
}
