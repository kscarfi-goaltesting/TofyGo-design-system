import type { SwitcherSize } from './LanguageSwitch.ts';
import type { CommonProps } from './shared.ts';

export const themeChoices = ['light', 'dark', 'auto'] as const;
export type ThemeChoice = (typeof themeChoices)[number];

/** Açık, koyu ya da cihazın ayarı. Çocukta ParentGate arkasında durur. @adult */
export interface ThemeSwitchProps extends CommonProps {
  /** Verilmezse "Theme" yazar. */
  label?: string | undefined;
  value: ThemeChoice;
  onChange: (value: ThemeChoice) => void;
  size?: SwitcherSize | undefined;
}
