import { useState, type ReactNode } from 'react';
import { NumberPadTexts, useControllableState, useMessages, type NumberPadProps as CoreNumberPadProps } from '@tofygo/core';
import { BackspaceIcon, CheckIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { usePress } from '../internal/press.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface NumberPadProps extends CoreNumberPadProps, WebProps<HTMLInputElement>, Pick<WebFieldProps, 'name' | 'form'> {}

const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;

export function NumberPad({ label, value, defaultValue = '', onChange, maxLength, onSubmit, size = 'md', disabled: off, name, form, testID, className, id, ref }: NumberPadProps) {
  const messages = useMessages(NumberPadTexts);
  const disabled = useDisabled(off);
  const { ids } = useField({ label, id });
  const [typed, setTyped] = useControllableState({ value, defaultValue, onChange });
  const [said, setSaid] = useState(false);
  const write = (raw: string) => {
    const next = raw.replace(/\D/g, '').slice(0, maxLength);
    if (next !== typed) setTyped(next);
  };
  // Odak tuştayken göstergenin değişen değerini okuyucu kendiliğinden söylemez.
  const press = (raw: string) => {
    setSaid(true);
    write(raw);
  };
  const submit = () => void (typed && onSubmit?.(typed));
  const key = (digit: string) => (
    <Key key={digit} inactive={disabled} onPress={() => press(typed + digit)}>
      {digit}
    </Key>
  );
  const remove = (
    <Key key="delete" label={messages.delete} inactive={disabled || !typed} onPress={() => press(typed.slice(0, -1))}>
      {(presses) => <Icon icon={BackspaceIcon} size="md" tone="inherit" playKey={presses} />}
    </Key>
  );
  return (
    <FieldShell
      label={label}
      ids={ids}
      className={className}
      aside={
        <span className="tg-hidden" role="status">
          {said ? typed || messages.empty : ''}
        </span>
      }
    >
      <span className="tg-number-pad" data-size={size}>
        <FieldBox size={size === 'lg' ? 'xl' : 'lg'} disabled={disabled}>
          <input
            ref={ref}
            id={ids.control}
            className="tg-field__control tg-number-pad__value"
            // Telefonun kendi klavyesi açılmaz: tuşlar zaten ekranda.
            inputMode="none"
            autoComplete="off"
            value={typed}
            onChange={(event) => {
              setSaid(false);
              write(event.target.value);
            }}
            onKeyDown={(event) => event.key === 'Enter' && submit()}
            disabled={disabled}
            name={name}
            form={form}
            data-testid={testID}
          />
        </FieldBox>
        <span
          className="tg-number-pad__keys"
          onKeyDown={(event) => {
            // Odak bir tuştayken de klavyeden rakam yazılır.
            if (disabled || event.ctrlKey || event.metaKey || event.altKey) return;
            if (/^\d$/.test(event.key)) press(typed + event.key);
            else if (event.key === 'Backspace') press(typed.slice(0, -1));
          }}
        >
          {digits.map(key)}
          {onSubmit ? remove : <span />}
          {key('0')}
          {onSubmit ? (
            <Key label={messages.submit} look="submit" inactive={disabled || !typed} onPress={submit}>
              {(presses) => <Icon icon={CheckIcon} size="md" tone="inherit" playKey={presses} />}
            </Key>
          ) : (
            remove
          )}
        </span>
      </span>
    </FieldShell>
  );
}

interface KeyProps {
  /** İkonlu tuşun adı. Rakam tuşunun adı rakamın kendisidir. */
  label?: string | undefined;
  look?: 'submit' | undefined;
  inactive: boolean;
  onPress: () => void;
  children: ReactNode | ((presses: number) => ReactNode);
}

function Key({ label, look, inactive, onPress, children }: KeyProps) {
  const { props, presses } = usePress({ onPress, inactive, sound: look ? 'button' : 'tap', haptic: look ? 'press' : 'tap' });
  return (
    <button {...props} type="button" className="tg-number-pad__key tg-press" data-look={look} data-disabled={inactive || undefined} aria-label={label} aria-disabled={inactive || undefined}>
      {typeof children === 'function' ? children(presses) : children}
    </button>
  );
}
