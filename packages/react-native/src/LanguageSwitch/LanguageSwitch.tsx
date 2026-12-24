import { LanguageSwitchTexts, useMessages, type LanguageSwitchProps as CoreLanguageSwitchProps } from '@tofygo/core';
import { SegmentedControl } from '../SegmentedControl/SegmentedControl.tsx';
import { Select } from '../Select/Select.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface LanguageSwitchProps extends CoreLanguageSwitchProps, NativeProps {}

/** Üç dile kadar hepsi görünür, fazlası listededir. */
const visible = 3;

export function LanguageSwitch({ label, languages, ...rest }: LanguageSwitchProps) {
  const messages = useMessages(LanguageSwitchTexts);
  const shared = { ...rest, label: label ?? messages.label, options: languages.map(({ code, name }) => ({ value: code, label: name, lang: code })) };
  return languages.length > visible ? <Select {...shared} /> : <SegmentedControl {...shared} />;
}
