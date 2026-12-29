import type { CommonProps, ShapedProps } from './shared.ts';

export const switcherSizes = ['sm', 'md', 'lg'] as const;
export type SwitcherSize = (typeof switcherSizes)[number];

/** Arayüzün dili. Her dilin adı kendi dilinde yazılır, bayrak kullanılmaz. @adult */
export interface LanguageSwitchProps extends CommonProps, ShapedProps {
  /** Verilmezse "Language" yazar. */
  label?: string | undefined;
  /** Seçilebilen diller. Her dilin adı kendi dilinde yazılır. */
  languages: readonly { code: string; name: string }[];
  /** Seçili dilin kodu. */
  value: string;
  /** Dil değişince koduyla çalışır. */
  onChange: (code: string) => void;
  /**
   * Boy. Aynı ad bütün bileşenlerde aynı basamaktır.
   * @default 'md'
   */
  size?: SwitcherSize | undefined;
}
