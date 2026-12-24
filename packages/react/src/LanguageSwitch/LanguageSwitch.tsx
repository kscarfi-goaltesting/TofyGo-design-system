import type { Ref } from 'react';
import { LanguageSwitchTexts, useMessages, type LanguageSwitchProps as CoreLanguageSwitchProps } from '@tofygo/core';
import { SegmentedControl } from '../SegmentedControl/SegmentedControl.tsx';
import { Select } from '../Select/Select.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface LanguageSwitchProps extends CoreLanguageSwitchProps, WebProps, WebFieldProps {}

/** Üç dile kadar hepsi görünür, fazlası listededir. */
const visible = 3;

export function LanguageSwitch({ label, languages, value, onChange, ref, ...rest }: LanguageSwitchProps) {
  const messages = useMessages(LanguageSwitchTexts);
  const options = languages.map(({ code, name }) => ({ value: code, label: name, lang: code }));
  const shared = { ...rest, label: label ?? messages.label, options, value, onChange };
  return languages.length > visible ? <Select {...shared} ref={ref as Ref<HTMLButtonElement>} /> : <SegmentedControl {...shared} ref={ref as Ref<HTMLDivElement>} />;
}
