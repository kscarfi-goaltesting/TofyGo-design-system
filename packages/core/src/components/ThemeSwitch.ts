import type { SwitcherSize } from './LanguageSwitch.ts';
import type { CommonProps, ShapedProps } from './shared.ts';

export const themeChoices = ['light', 'dark', 'auto'] as const;
export type ThemeChoice = (typeof themeChoices)[number];

/** Açık, koyu ya da cihazın ayarı. Çocukta ParentGate arkasında durur. @adult */
export interface ThemeSwitchProps extends CommonProps, ShapedProps {
  /** Verilmezse "Theme" yazar. */
  label?: string | undefined;
  /** Seçili tema. `auto` cihazı izler. */
  value: ThemeChoice;
  /** Tema seçilince adıyla çalışır. */
  onChange: (value: ThemeChoice) => void;
  /**
   * Boy. Aynı ad bütün bileşenlerde aynı basamaktır.
   * @default 'md'
   */
  size?: SwitcherSize | undefined;
}
