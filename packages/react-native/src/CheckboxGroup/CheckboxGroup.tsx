import { useControllableState, type CheckboxGroupProps as CoreCheckboxGroupProps } from '@tofygo/core';
import { Choice, ChoiceBox } from '../internal/choice.tsx';
import { ChoiceList } from '../internal/choice-list.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell } from '../internal/field.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface CheckboxGroupProps extends CoreCheckboxGroupProps, NativeProps {}

export function CheckboxGroup({ options, value, defaultValue = [], onChange, orientation = 'vertical', size = 'md', disabled: off, readOnly, testID, style, ref, ...field }: CheckboxGroupProps) {
  const disabled = useDisabled(off);
  const [picked, setPicked] = useControllableState<readonly string[]>({ value, defaultValue, onChange: onChange && ((next) => onChange([...next])) });
  const toggle = (changed: string) => setPicked(options.filter((option) => picked.includes(option.value) !== (option.value === changed)).map((option) => option.value));
  return (
    <FieldShell {...field} group="group" hug style={style}>
      <ChoiceList ref={ref} testID={testID} options={options} size={size} orientation={orientation} notYet={field.status === 'not-yet'}>
        {(option, _index, inline) => {
          const checked = picked.includes(option.value);
          const closed = disabled || option.disabled;
          return (
            <Choice
              key={option.value}
              role="checkbox"
              checked={checked}
              label={option.label}
              description={option.description}
              icon={option.icon}
              size={size}
              disabled={closed}
              readOnly={readOnly}
              inline={inline}
              onPress={() => toggle(option.value)}
              control={<ChoiceBox checked={checked} size={size} status={field.status === 'not-yet' ? 'default' : field.status} disabled={closed} readOnly={readOnly} />}
            />
          );
        }}
      </ChoiceList>
    </FieldShell>
  );
}
