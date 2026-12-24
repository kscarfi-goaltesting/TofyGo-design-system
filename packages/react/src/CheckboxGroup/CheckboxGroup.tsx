import { toggleOption, useControllableState, type CheckboxGroupProps as CoreCheckboxGroupProps } from '@tofygo/core';
import { ChoiceGroup } from '../internal/choice.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface CheckboxGroupProps extends CoreCheckboxGroupProps, WebProps<HTMLFieldSetElement>, Pick<WebFieldProps, 'name' | 'form'> {}

export function CheckboxGroup({ value, defaultValue = [], onChange, orientation = 'vertical', size = 'md', ...group }: CheckboxGroupProps) {
  const { options, name, form } = group;
  const [picked, setPicked, reset] = useControllableState<readonly string[]>({ value, defaultValue, onChange: onChange && ((next) => onChange([...next])) });
  return (
    <ChoiceGroup {...group} orientation={orientation} size={size} type="checkbox" isPicked={(option) => picked.includes(option)} onPick={(option) => setPicked(toggleOption(options, picked, option))} onReset={reset}>
      {/* Listeden süzülmüş ya da daha yüklenmemiş seçimler de forma girer. */}
      {name && picked.map((held) => options.some((option) => option.value === held) || <input key={held} type="hidden" name={name} form={form} value={held} />)}
    </ChoiceGroup>
  );
}
