import { themeChoices, ThemeSwitchTexts, useMessages, type ThemeChoice, type ThemeSwitchProps as CoreThemeSwitchProps } from '@tofygo/core';
import { DevicesIcon, MoonIcon, SunIcon } from '@tofygo/icons';
import { SegmentedControl } from '../SegmentedControl/SegmentedControl.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface ThemeSwitchProps extends CoreThemeSwitchProps, NativeProps {}

const icons = { light: SunIcon, dark: MoonIcon, auto: DevicesIcon };

export function ThemeSwitch({ label, onChange, ...rest }: ThemeSwitchProps) {
  const messages = useMessages(ThemeSwitchTexts);
  return (
    <SegmentedControl
      {...rest}
      label={label ?? messages.label}
      options={themeChoices.map((choice) => ({ value: choice, label: messages[choice], icon: icons[choice] }))}
      onChange={(choice) => onChange(choice as ThemeChoice)}
    />
  );
}
