import { themeChoices, ThemeSwitchTexts, useMessages, type ThemeChoice, type ThemeSwitchProps as CoreThemeSwitchProps } from '@tofygo/core';
import { DevicesIcon, MoonIcon, SunIcon } from '@tofygo/icons';
import { SegmentedControl } from '../SegmentedControl/SegmentedControl.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface ThemeSwitchProps extends CoreThemeSwitchProps, WebProps<HTMLDivElement>, WebFieldProps {}

const icons = { light: SunIcon, dark: MoonIcon, auto: DevicesIcon };

export function ThemeSwitch({ label, onChange, className, ...rest }: ThemeSwitchProps) {
  const messages = useMessages(ThemeSwitchTexts);
  return (
    <SegmentedControl
      {...rest}
      className={className}
      label={label ?? messages.label}
      options={themeChoices.map((choice) => ({ value: choice, label: messages[choice], icon: icons[choice] }))}
      onChange={(choice) => onChange(choice as ThemeChoice)}
    />
  );
}
