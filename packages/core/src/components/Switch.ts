import type { CommonProps } from './shared.ts';

export const switchSizes = ['sm', 'md', 'lg'] as const;
export type SwitchSize = (typeof switchSizes)[number];

/** Hemen uygulanan açma ve kapama. */
export interface SwitchProps extends CommonProps {
  /** Açılan şeyin adı: "Sound". "Turn on" yazılmaz. */
  label: string;
  description?: string | undefined;
  checked?: boolean | undefined;
  defaultChecked?: boolean | undefined;
  onChange?: ((checked: boolean) => void) | undefined;
  size?: SwitchSize | undefined;
  disabled?: boolean | undefined;
}
