import type { CommonProps } from './shared.ts';

export const switcherSizes = ['sm', 'md', 'lg'] as const;
export type SwitcherSize = (typeof switcherSizes)[number];

/** Arayüzün dili. Her dilin adı kendi dilinde yazılır, bayrak kullanılmaz. @adult */
export interface LanguageSwitchProps extends CommonProps {
  /** Verilmezse "Language" yazar. */
  label?: string | undefined;
  languages: readonly { code: string; name: string }[];
  value: string;
  onChange: (code: string) => void;
  size?: SwitcherSize | undefined;
}
