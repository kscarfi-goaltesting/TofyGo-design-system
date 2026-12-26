import { useState } from 'react';
import { NumberInputTexts, useLocale, useMessages, useNumberInput, type NumberInputProps as CoreNumberInputProps } from '@ds/core';
import { MinusIcon, PlusIcon } from '@ds/icons';
import { useDisabled } from '../internal/disabled.ts';
import { FieldAction } from '../internal/field-action.tsx';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { useAfterPress, useFormField } from '../internal/form-field.ts';
import { useFormProps } from '../internal/form-props.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface NumberInputProps extends CoreNumberInputProps, WebProps<HTMLInputElement>, WebFieldProps {}

export function NumberInput({ value, defaultValue, onChange, min: least, max: most, step: by, unit, size = 'md', disabled: off, readOnly, name, form, required, testID, className, id, ref, ...given }: NumberInputProps) {
  const field = useFormProps({ ...given, id, name, onChange });
  const messages = useMessages(NumberInputTexts);
  const { locale } = useLocale();
  const disabled = useDisabled(off);
  const number = useNumberInput({ value, defaultValue, onChange: field.onChange, min: least, max: most, step: by, locale });
  const { min, max, step } = number;
  const afterPress = useAfterPress();
  const [corrected, setCorrected] = useState(false);
  const [said, setSaid] = useState(0);
  const written = (part: number) => part.toLocaleString(locale);
  const range = min !== undefined && max !== undefined ? messages.between(written(min), written(max)) : min !== undefined ? messages.atLeast(written(min)) : max !== undefined ? messages.atMost(written(max)) : undefined;
  // Sınırın dışında yazılan sayı kendiliğinden değişir. Neden değiştiğini alan söyler.
  const note = field.message ?? (corrected ? range : undefined);
  const { ids, aria } = useField({ ...field, message: note });
  const spoken = unit && number.text ? `${number.text} ${unit}` : number.text;
  const closed = disabled || readOnly;
  const press = (change: () => void) => () => {
    setCorrected(false);
    setSaid((count) => count + 1);
    change();
  };
  const action = (at: 'start' | 'end') => {
    const [icon, name, change, can] = at === 'start' ? [MinusIcon, messages.decrease, number.decrease, number.canDecrease] : [PlusIcon, messages.increase, number.increase, number.canIncrease];
    return <FieldAction icon={icon} label={name(field.label)} onPress={press(change)} size={size} look="step" at={at} inactive={closed || !can} skipTab />;
  };
  return (
    <FieldShell
      {...field}
      ids={ids}
      hug
      message={note}
      className={className}
      aside={
        // Odak butondayken alanın değişen değerini okuyucu kendiliğinden söylemez.
        <span className="ds-hidden" role="status">
          {said > 0 ? spoken : ''}
        </span>
      }
    >
      <FieldBox size={size} shape={field.shape} status={field.status} disabled={disabled} readOnly={readOnly} className="ds-number-input">
        {action('start')}
        <span className="ds-number-input__value">
          <span className="ds-number-input__size" data-value={number.text}>
            <input
              {...aria}
              ref={useFormField(number.reset, [ref])}
              id={ids.control}
              className="ds-field__control"
              role="spinbutton"
              inputMode={step === undefined || Number.isInteger(step) ? 'numeric' : 'decimal'}
              autoComplete="off"
              size={1}
              aria-valuenow={number.value ?? undefined}
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuetext={spoken || undefined}
              value={number.text}
              onChange={(event) => {
                setCorrected(false);
                setSaid(0);
                number.write(event.target.value);
              }}
              onBlur={() => number.commit() && afterPress(() => setCorrected(true))}
              onKeyDown={(event) => {
                if (event.nativeEvent.isComposing) return;
                if (event.key === 'Enter') setCorrected(number.commit());
                if (closed || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
                event.preventDefault();
                setCorrected(false);
                (event.key === 'ArrowUp' ? number.increase : number.decrease)();
              }}
              disabled={disabled}
              readOnly={readOnly}
              form={form}
              required={required}
              data-testid={testID}
            />
          </span>
          {unit && (
            <span className="ds-field__suffix" aria-hidden="true">
              {unit}
            </span>
          )}
        </span>
        {action('end')}
        {/* Görünen yazı dile göre biçimlenir. Form hep aynı biçimi alır: 2.5. */}
        {name && <input type="hidden" name={name} form={form} value={number.value ?? ''} disabled={disabled} />}
      </FieldBox>
    </FieldShell>
  );
}
