import { useId, useRef } from 'react';
import { useControllableState, type RadioGroupProps as CoreRadioGroupProps } from '@tofygo/core';
import { Choice, ChoiceBox } from '../internal/choice.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell, useField } from '../internal/field.tsx';
import { choiceForms, useFit } from '../internal/fit.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface RadioGroupProps extends CoreRadioGroupProps, WebProps<HTMLFieldSetElement>, WebFieldProps {}

/** Ok tuşları, tek Tab durağı ve form değeri tarayıcının kendi radyo grubundandır. */
export function RadioGroup({ options, value, defaultValue = null, onChange, orientation = 'vertical', size = 'md', disabled: off, readOnly, name, form, required, testID, className, id, ref, ...field }: RadioGroupProps) {
  const group = useId();
  const disabled = useDisabled(off);
  const { ids, aria } = useField({ ...field, id });
  const row = useRef<HTMLFieldSetElement>(null);
  useFit(row, choiceForms, orientation === 'horizontal');
  const [picked, setPicked] = useControllableState<string | null>({ value, defaultValue, onChange: onChange && ((next) => next !== null && onChange(next)) });
  return (
    <FieldShell {...field} ids={ids} group className={className}>
      <fieldset
        {...aria}
        ref={useMergedRef(row, ref)}
        id={ids.control}
        role="radiogroup"
        className="tg-choices"
        aria-labelledby={ids.label}
        aria-readonly={readOnly || undefined}
        aria-required={required || undefined}
        disabled={disabled}
        data-orientation={orientation}
        data-status={field.status}
        data-testid={testID}
      >
        {options.map((option) => (
          <Choice
            key={option.value}
            type="radio"
            label={option.label}
            description={option.description}
            icon={option.icon}
            size={size}
            status={field.status}
            checked={option.value === picked}
            onChange={() => setPicked(option.value)}
            control={<ChoiceBox kind="radio" checked={option.value === picked} size={size} />}
            disabled={option.disabled}
            readOnly={readOnly}
            name={name ?? group}
            form={form}
            required={required}
            value={option.value}
          />
        ))}
      </fieldset>
    </FieldShell>
  );
}
