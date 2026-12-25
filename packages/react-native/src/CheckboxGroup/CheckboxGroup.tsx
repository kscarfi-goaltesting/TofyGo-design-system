import { useRef } from 'react';
import type { HostInstance } from 'react-native';
import { toggleOption, useControllableState, type CheckboxGroupProps as CoreCheckboxGroupProps } from '@ds/core';
import { moveFocus } from '../internal/announce.ts';
import { Choice, ChoiceBox } from '../internal/choice.tsx';
import { ChoiceList } from '../internal/choice-list.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface CheckboxGroupProps extends CoreCheckboxGroupProps, NativeProps {}

export function CheckboxGroup({ options, value, defaultValue = [], onChange, orientation = 'vertical', size = 'md', disabled: off, readOnly, testID, style, ref, ...given }: CheckboxGroupProps) {
  const first = useRef<HostInstance>(null);
  const field = useFormProps({ ...given, onChange }, () => moveFocus(first.current));
  const disabled = useDisabled(off);
  const [picked, setPicked] = useControllableState<readonly string[]>({ value, defaultValue, onChange: (next) => field.onChange?.([...next]) });
  return (
    <FieldShell {...field} group="group" hug style={style}>
      <ChoiceList ref={ref} testID={testID} options={options} size={size} orientation={orientation} status={field.status}>
        {(option, index, inline) => {
          const checked = picked.includes(option.value);
          const closed = disabled || option.disabled;
          return (
            <Choice
              key={option.value}
              ref={index === 0 ? first : undefined}
              role="checkbox"
              checked={checked}
              label={option.label}
              description={option.description}
              icon={option.icon}
              size={size}
              disabled={closed}
              readOnly={readOnly}
              inline={inline}
              onPress={() => setPicked(toggleOption(options, picked, option.value))}
              control={<ChoiceBox checked={checked} size={size} status={field.status === 'correct' ? 'correct' : 'default'} disabled={closed} readOnly={readOnly} />}
            />
          );
        }}
      </ChoiceList>
    </FieldShell>
  );
}
