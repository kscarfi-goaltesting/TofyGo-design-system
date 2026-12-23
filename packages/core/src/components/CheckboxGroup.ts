import type { CheckboxSize } from './Checkbox.ts';
import type { ChoiceOption, FieldProps } from './shared.ts';

/** Birden çok seçim. */
export interface CheckboxGroupProps extends FieldProps {
  options: readonly ChoiceOption[];
  value?: readonly string[] | undefined;
  defaultValue?: readonly string[] | undefined;
  /** Seçenekler, listedeki sırayla. */
  onChange?: ((value: string[]) => void) | undefined;
  /** Yatay dizi dar kapta alt alta iner. */
  orientation?: 'vertical' | 'horizontal' | undefined;
  size?: CheckboxSize | undefined;
}
