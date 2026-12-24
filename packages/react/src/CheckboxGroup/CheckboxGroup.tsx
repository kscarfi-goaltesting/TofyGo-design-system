import { useRef } from 'react';
import { useControllableState, type CheckboxGroupProps as CoreCheckboxGroupProps } from '@tofygo/core';
import { Choice, ChoiceBox } from '../internal/choice.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell, useField } from '../internal/field.tsx';
import { choiceForms, useFit } from '../internal/fit.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface CheckboxGroupProps extends CoreCheckboxGroupProps, WebProps<HTMLFieldSetElement>, Pick<WebFieldProps, 'name' | 'form'> {}

export function CheckboxGroup({ options, value, defaultValue = [], onChange, orientation = 'vertical', size = 'md', disabled: off, readOnly, name, form, testID, className, id, ref, ...field }: CheckboxGroupProps) {
  const disabled = useDisabled(off);
  const { ids, aria } = useField({ ...field, id });
  const row = useRef<HTMLFieldSetElement>(null);
  useFit(row, choiceForms, orientation === 'horizontal');
  const [picked, setPicked] = useControllableState<readonly string[]>({ value, defaultValue, onChange: onChange && ((next) => onChange([...next])) });
  const toggle = (changed: string, on: boolean) => setPicked(options.filter((option) => (option.value === changed ? on : picked.includes(option.value))).map((option) => option.value));
  return (
    <FieldShell {...field} ids={ids} group className={className}>
      <fieldset ref={useMergedRef(row, ref)} id={ids.control} className="tg-choices" aria-labelledby={ids.label} aria-describedby={aria['aria-describedby']} disabled={disabled} data-orientation={orientation} data-status={field.status} data-testid={testID}>
        {options.map((option) => {
          const checked = picked.includes(option.value);
          return (
            <Choice
              key={option.value}
              type="checkbox"
              label={option.label}
              description={option.description}
              icon={option.icon}
              size={size}
              status={field.status}
              checked={checked}
              onChange={(on) => toggle(option.value, on)}
              control={<ChoiceBox checked={checked} size={size} />}
              disabled={option.disabled}
              readOnly={readOnly}
              name={name}
              form={form}
              value={option.value}
              aria-invalid={aria['aria-invalid']}
            />
          );
        })}
      </fieldset>
    </FieldShell>
  );
}
