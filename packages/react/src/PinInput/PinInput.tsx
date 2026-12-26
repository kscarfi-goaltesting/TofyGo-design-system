import type { CSSProperties } from 'react';
import { PinInputTexts, useMessages, usePinInput, type PinInputProps as CorePinInputProps } from '@ds/core';
import { useApp } from '../AppProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell, useField } from '../internal/field.tsx';
import { usePill } from '../internal/pill.ts';
import { useFormField } from '../internal/form-field.ts';
import { useFormProps } from '../internal/form-props.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface PinInputProps extends CorePinInputProps, WebProps<HTMLInputElement>, WebFieldProps {}

/** Tek gerçek giriş kutuların üstünde durur ve görünmez. Yapıştırma, tek kullanımlık kod ve ekran okuyucu bu yüzden çalışır. */
export function PinInput({ length = 4, value, defaultValue, onChange, onComplete, kind = 'digits', secret, size = 'lg', disabled: off, readOnly, name, form, required, testID, className, id, ref, ...given }: PinInputProps) {
  const field = useFormProps({ ...given, id, name, onChange });
  const messages = useMessages(PinInputTexts);
  const { audience } = useApp();
  const disabled = useDisabled(off);
  const pin = usePinInput({ length, value, defaultValue, onChange: field.onChange, onComplete, kind });
  const { ids, aria } = useField(field, { extra: true });
  const pill = usePill(field.shape);
  return (
    <FieldShell
      {...field}
      ids={ids}
      hug
      className={className}
      aside={
        <span id={ids.extra} className="ds-hidden">
          {messages[kind](length)}
        </span>
      }
    >
      <span className={cx('ds-pin-input', pill)} style={{ '--_count': length } as CSSProperties} data-size={size} data-status={field.status} data-disabled={disabled || undefined} data-readonly={readOnly || undefined}>
        <input
          {...aria}
          ref={useFormField(pin.reset, [ref])}
          id={ids.control}
          className="ds-pin-input__control"
          type={secret ? 'password' : 'text'}
          inputMode={kind === 'digits' ? 'numeric' : 'text'}
          // Telefon mesajla gelen kodu yalnızca yetişkine önerir.
          autoComplete={audience === 'adult' && kind === 'digits' ? 'one-time-code' : 'off'}
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          value={pin.value}
          onChange={(event) => pin.write(event.target.value)}
          // Kutularda imleç yoktur: yazı hep sona eklenir, silme hep sondan başlar.
          onSelect={({ currentTarget: input }) => {
            const end = input.value.length;
            if (input.selectionStart === input.selectionEnd && input.selectionEnd !== end) input.setSelectionRange(end, end);
          }}
          disabled={disabled}
          readOnly={readOnly}
          name={name}
          form={form}
          required={required}
          data-testid={testID}
        />
        {pin.cells.map((character, index) => (
          <span key={index} className="ds-pin-input__cell" data-active={index === pin.active || undefined} aria-hidden="true">
            {character !== null && (
              <span key={character} className="ds-pin-input__character">
                {secret ? <span className="ds-pin-input__dot" /> : character}
              </span>
            )}
          </span>
        ))}
      </span>
    </FieldShell>
  );
}
