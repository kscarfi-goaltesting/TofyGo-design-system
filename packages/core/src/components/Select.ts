import type { ChoiceOption, ControlSize, FieldProps, ShapedProps } from './shared.ts';

/** Listeden bir seçim. Dar kapta liste alttan açılan panel olur. */
export interface SelectProps extends FieldProps, ShapedProps {
  /** Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür. Elliden çoksa Combobox kullanılır. */
  options: readonly ChoiceOption[];
  /** Seçili değer. Seçim yoksa `null`. */
  value?: string | null | undefined;
  /** İlk seçili değer. */
  defaultValue?: string | null | undefined;
  /**
   * Değer değişince yeni değerle çalışır. Boş başlayan seçim web'de form sıfırlanınca boşalır ama burada haber verilmez.
   * Değeri uygulama tutuyorsa onu formun `onReset` olayında boşalt.
   */
  onChange?: ((value: string) => void) | undefined;
  /** Seçim yokken: "Pick a city". */
  placeholder?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: ControlSize | undefined;
}
