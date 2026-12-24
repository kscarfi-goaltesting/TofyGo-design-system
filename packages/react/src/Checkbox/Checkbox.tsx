import { useEffect, useRef } from 'react';
import { useControllableState, type CheckboxProps as CoreCheckboxProps } from '@tofygo/core';
import { CheckCircleIcon, NotYetIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Choice, ChoiceBox } from '../internal/choice.tsx';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { useField } from '../internal/field.tsx';
import { useMergedRef } from '../internal/refs.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface CheckboxProps extends CoreCheckboxProps, WebProps<HTMLInputElement>, WebFieldProps {
  /** Form gönderilince giden değer. Verilmezse tarayıcı "on" gönderir. */
  value?: string | undefined;
}

export function Checkbox({ label, hideLabel, description, checked, defaultChecked = false, onChange, indeterminate = false, status, message, size = 'md', disabled: off, name, value, form, required, testID, className, id, ref }: CheckboxProps) {
  const disabled = useDisabled(off);
  const input = useRef<HTMLInputElement>(null);
  const [on, setOn] = useControllableState({ value: checked, defaultValue: defaultChecked, onChange });
  const { ids, aria } = useField({ label, message, status, id });
  // Yarım işaret HTML'de yazılamaz, yalnızca girişin kendisine verilir. Tarayıcı her dokunuşta onu siler.
  const syncIndeterminate = () => {
    if (input.current) input.current.indeterminate = indeterminate;
  };
  useEffect(syncIndeterminate);
  return (
    <div className={cx('tg-checkbox', className)} data-size={size}>
      <Choice
        {...aria}
        ref={useMergedRef(input, ref)}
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
      {/* Boşken de sayfada durur; sonra gelen cümle ancak böyle duyurulur. */}
      <span id={ids.message} className="tg-checkbox__message" aria-live="polite">
        {message && status === 'correct' && <Icon icon={CheckCircleIcon} tone="correct" />}
        {message && status === 'not-yet' && <Icon icon={NotYetIcon} tone="not-yet" />}
        {message && <span className="tg-checkbox__text">{message}</span>}
      </span>
    </div>
  );
}
