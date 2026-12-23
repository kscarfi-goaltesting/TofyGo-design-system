import type { CommonProps, FieldStatus } from './shared.ts';

export const checkboxSizes = ['sm', 'md', 'lg'] as const;
export type CheckboxSize = (typeof checkboxSizes)[number];

/** Tek bir evet ya da hayır. Kaydedince uygulanır; hemen uygulanan için Switch. */
export interface CheckboxProps extends CommonProps {
  /** İşaretlenince ne olacağı. Olumsuz cümle kurulmaz. */
  label: string;
  description?: string | undefined;
  checked?: boolean | undefined;
  defaultChecked?: boolean | undefined;
  onChange?: ((checked: boolean) => void) | undefined;
  /** Alt seçeneklerin bir kısmı işaretli. */
  indeterminate?: boolean | undefined;
  status?: FieldStatus | undefined;
  message?: string | undefined;
  size?: CheckboxSize | undefined;
  disabled?: boolean | undefined;
}
