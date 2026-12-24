import type { CheckboxSize } from './Checkbox.ts';
import type { ChoiceOption, FieldProps } from './shared.ts';

/** Birden çok seçim. */
export interface CheckboxGroupProps extends FieldProps {
  /** Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür. */
  options: readonly ChoiceOption[];
  /** Seçili değerler. Verilirse siz yönetirsiniz. */
  value?: readonly string[] | undefined;
  /** İlk seçili değerler. */
  defaultValue?: readonly string[] | undefined;
  /** Seçilenler, listedeki sırayla. Listede olmayan seçim silinmez, başta gelir. */
  onChange?: ((value: string[]) => void) | undefined;
  /** Yatay dizi dar kapta alt alta iner. */
  orientation?: 'vertical' | 'horizontal' | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: CheckboxSize | undefined;
}
