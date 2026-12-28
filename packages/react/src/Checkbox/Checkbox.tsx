import { useEffect, useRef } from 'react';
import { useControllableState, type CheckboxProps as CoreCheckboxProps } from '@ds/core';
import { Choice, ChoiceBox } from '../internal/choice.tsx';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldMessage, useField } from '../internal/field.tsx';
import { useFormField } from '../internal/form-field.ts';
import { useFormProps } from '../internal/form-props.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface CheckboxProps extends CoreCheckboxProps, WebProps<HTMLInputElement>, WebFieldProps {
  /** Form gönderilince giden değer. Verilmezse tarayıcı "on" gönderir. */
  value?: string | undefined;
}

export function Checkbox({ label, hideLabel, description, checked, defaultChecked = false, onChange, indeterminate = false, size = 'md', disabled: off, name, value, form, required, testID, className, id, ref, ...given }: CheckboxProps) {
  const { status, message, ...field } = useFormProps({ ...given, id, name, onChange });
  const disabled = useDisabled(off);
  const input = useRef<HTMLInputElement>(null);
  const [on, setOn, reset] = useControllableState({ value: checked, defaultValue: defaultChecked, onChange: field.onChange });
  const { ids, aria } = useField({ label, message, status, id: field.id });
  // Yarım işaret HTML'de yazılamaz, yalnızca girişin kendisine verilir. Tarayıcı her dokunuşta onu siler.
  const syncIndeterminate = () => {
    if (input.current) input.current.indeterminate = indeterminate;
  };
  useEffect(syncIndeterminate);
  return (
    <div className={cx('ds-checkbox', className)} data-field={field.formKey} data-size={size}>
      <Choice
        {...aria}
        ref={useFormField(reset, [input, ref])}
        id={ids.control}
        type="checkbox"
        label={label}
        hideLabel={hideLabel}
        description={description}
        size={size}
        status={status}
        checked={on}
        onChange={(next) => {
          setOn(next);
          syncIndeterminate();
        }}
        control={<ChoiceBox checked={on} indeterminate={indeterminate} size={size} />}
        disabled={disabled}
        name={name}
        value={value}
        form={form}
        required={required}
        data-testid={testID}
      />
      <FieldMessage id={ids.message} message={message} status={status} />
    </div>
  );
}
