import type { ChoiceOption, ControlSize, FieldProps } from './shared.ts';

/** Listeden bir seçim. Dar kapta liste alttan açılan panel olur. */
export interface SelectProps extends FieldProps {
  options: readonly ChoiceOption[];
  value?: string | null | undefined;
  defaultValue?: string | null | undefined;
  onChange?: ((value: string) => void) | undefined;
  /** Seçim yokken: "Pick a city". */
  placeholder?: string | undefined;
  size?: ControlSize | undefined;
}
