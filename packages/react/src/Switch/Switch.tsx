import { useControllableState, type SwitchProps as CoreSwitchProps } from '@tofygo/core';
import { CheckIcon } from '@tofygo/icons';
import { Choice } from '../internal/choice.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { useFormField } from '../internal/form-field.ts';
import { Mark } from '../internal/Mark.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface SwitchProps extends CoreSwitchProps, WebProps<HTMLInputElement>, Omit<WebFieldProps, 'required'> {
  /** Form gönderilince giden değer. Verilmezse tarayıcı "on" gönderir. */
  value?: string | undefined;
}

export function Switch({ label, description, checked, defaultChecked = false, onChange, size = 'md', disabled: off, name, value, form, testID, className, id, ref }: SwitchProps) {
  const disabled = useDisabled(off);
  const [on, setOn, reset] = useControllableState({ value: checked, defaultValue: defaultChecked, onChange });
  return (
    <Choice
      ref={useFormField(reset, [ref])}
      id={id}
      className={className}
      type="checkbox"
      role="switch"
      label={label}
      description={description}
      size={size}
      checked={on}
      onChange={setOn}
      sound={on ? 'switch-off' : 'switch-on'}
      controlAt="end"
      control={
        <span className="tg-switch" data-size={size} data-on={on || undefined} aria-hidden="true">
          <span className="tg-state" data-visible={on || undefined} />
          <span className="tg-switch__knob">
            <span className="tg-switch__mark">
              <Mark icon={CheckIcon} visible={on} />
            </span>
          </span>
        </span>
      }
      disabled={disabled}
      name={name}
      value={value}
      form={form}
      data-testid={testID}
    />
  );
}
