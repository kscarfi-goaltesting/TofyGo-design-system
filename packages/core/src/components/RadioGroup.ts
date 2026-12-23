import type { ChoiceOption, FieldProps } from './shared.ts';

export const radioSizes = ['sm', 'md', 'lg'] as const;
export type RadioSize = (typeof radioSizes)[number];

/** Seçeneklerden biri. Soru şıkkı için AnswerGroup kullanılır. */
export interface RadioGroupProps extends FieldProps {
  options: readonly ChoiceOption[];
  value?: string | null | undefined;
  defaultValue?: string | null | undefined;
  onChange?: ((value: string) => void) | undefined;
  /** Yatay dizi dar kapta alt alta iner. */
  orientation?: 'vertical' | 'horizontal' | undefined;
  size?: RadioSize | undefined;
}
