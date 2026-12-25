import { useState, type ReactNode } from 'react';
import { NumberPadTexts, useMessages, type NumberPadProps as CoreNumberPadProps } from '@ds/core';
import { BackspaceIcon, CheckIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from '../internal/cx.ts';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { useTextEntry } from '../internal/form-field.ts';
import { usePill } from '../internal/pill.ts';
import { usePress } from '../internal/press.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface NumberPadProps extends CoreNumberPadProps, WebProps<HTMLInputElement>, Pick<WebFieldProps, 'name' | 'form'> {}

const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;

export function NumberPad({ label, defaultValue = '', onSubmit, size = 'md', className, id, ref, ...entry }: NumberPadProps) {
  const messages = useMessages(NumberPadTexts);
  const submit = (text: string) => void (text && onSubmit?.(text));
  const { text: typed, setText, disabled, props } = useTextEntry({ ...entry, defaultValue, onSubmit: submit }, [ref]);
  const { ids } = useField({ label, id });
  const pill = usePill();
  const [said, setSaid] = useState(false);
  const write = (raw: string) => setText(raw.replace(/\D/g, '').slice(0, props.maxLength));
  // Odak tuştayken göstergenin değişen değerini okuyucu kendiliğinden söylemez.
  const press = (raw: string) => {
    setSaid(true);
    write(raw);
  };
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
        <span className="ds-hidden" role="status">
          {said ? typed || messages.empty : ''}
        </span>
      }
    >
      <span className={cx('ds-number-pad', pill)} data-size={size}>
        <FieldBox size={size === 'lg' ? 'xl' : 'lg'} disabled={disabled}>
          <input
            {...props}
            id={ids.control}
            className="ds-field__control ds-number-pad__value"
            // Telefonun kendi klavyesi açılmaz: tuşlar zaten ekranda.
            inputMode="none"
            autoComplete="off"
            onChange={(event) => {
              setSaid(false);
              write(event.target.value);
            }}
            // Yapıştırılan boşluk ve çizgi ayıklanır, sınırı `write` koyar.
            maxLength={undefined}
          />
        </FieldBox>
        <span
          className="ds-number-pad__keys"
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
            <Key label={messages.submit} look="submit" inactive={disabled || !typed} onPress={() => submit(typed)}>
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
    <button {...props} type="button" className="ds-number-pad__key ds-press" data-look={look} data-disabled={inactive || undefined} aria-label={label} aria-disabled={inactive || undefined}>
      {typeof children === 'function' ? children(presses) : children}
    </button>
  );
}
