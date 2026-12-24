import { useState } from 'react';
import { PasswordFieldTexts, useControllableState, useMessages, type PasswordFieldProps as CorePasswordFieldProps } from '@tofygo/core';
import { CheckCircleIcon, EyeIcon, EyeOffIcon } from '@tofygo/icons';
import { useAfterPress } from '../internal/after-press.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldAction } from '../internal/field-action.tsx';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { Mark } from '../internal/Mark.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface PasswordFieldProps extends CorePasswordFieldProps, WebProps<HTMLInputElement>, WebFieldProps {}

export function PasswordField({ value, defaultValue = '', onChange, onBlur, onSubmit, purpose = 'current', rules, size = 'md', disabled: off, readOnly, name, form, required, testID, className, id, ref, ...field }: PasswordFieldProps) {
  const messages = useMessages(PasswordFieldTexts);
  const disabled = useDisabled(off);
  const afterPress = useAfterPress();
  const [text, setText] = useControllableState({ value, defaultValue, onChange });
  const [shown, setShown] = useState<boolean>();
  const { ids, aria } = useField({ ...field, id }, { extra: rules !== undefined });
  return (
    <div className={className}>
      <FieldShell
        {...field}
        ids={ids}
        aside={
          <span className="tg-hidden" role="status">
            {shown === undefined ? '' : shown ? messages.shown : messages.hidden}
          </span>
        }
      >
        <FieldBox size={size} status={field.status} disabled={disabled} readOnly={readOnly}>
          <input
            {...aria}
            ref={ref}
            id={ids.control}
            className="tg-field__control"
            type={shown ? 'text' : 'password'}
            // Şifre yöneticisi eski şifreyi doldurur ya da yenisini önerir. Yapıştırma engellenmez.
            autoComplete={purpose === 'new' ? 'new-password' : 'current-password'}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onBlur={() => onBlur && afterPress(() => onBlur(text))}
            onKeyDown={(event) => event.key === 'Enter' && onSubmit?.(text)}
            enterKeyHint={onSubmit && 'done'}
            disabled={disabled}
            readOnly={readOnly}
            name={name}
            form={form}
            required={required}
            data-testid={testID}
          />
          <FieldAction icon={shown ? EyeOffIcon : EyeIcon} label={shown ? messages.hide : messages.show} onPress={() => setShown(!shown)} size={size} inactive={disabled} />
        </FieldBox>
      </FieldShell>
      {rules && (
        <ul id={ids.extra} role="list" className="tg-password-field__rules">
          {rules.map((rule) => (
            <li key={rule.id} className="tg-password-field__rule" data-met={rule.met || undefined}>
              <span className="tg-password-field__mark">
                <Mark icon={CheckCircleIcon} visible={rule.met} tone="correct" />
              </span>
              {rule.label}
              <span className="tg-hidden">, {rule.met ? messages.ruleMet : messages.ruleNotMet}.</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
