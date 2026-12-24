import { useId } from 'react';
import { useControllableState, type RadioGroupProps as CoreRadioGroupProps } from '@tofygo/core';
import { ChoiceGroup } from '../internal/choice.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface RadioGroupProps extends CoreRadioGroupProps, WebProps<HTMLFieldSetElement>, WebFieldProps {}

export function RadioGroup({ value, defaultValue = null, onChange, orientation = 'vertical', size = 'md', name, ...group }: RadioGroupProps) {
  const auto = useId();
  const [picked, setPicked, reset] = useControllableState<string | null>({ value, defaultValue, onChange: onChange && ((next) => next !== null && onChange(next)) });
  return <ChoiceGroup {...group} orientation={orientation} size={size} type="radio" name={name ?? auto} isPicked={(option) => option === picked} onPick={setPicked} onReset={reset} />;
}
