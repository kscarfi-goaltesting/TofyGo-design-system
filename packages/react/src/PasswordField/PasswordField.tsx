import { useState } from 'react';
import { PasswordFieldTexts, useMessages, type PasswordFieldProps as CorePasswordFieldProps } from '@ds/core';
import { CheckCircleIcon, EyeIcon, EyeOffIcon } from '@ds/icons';
import { cx } from '../internal/cx.ts';
import { FieldAction } from '../internal/field-action.tsx';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { Mark } from '../internal/Mark.tsx';
import { useTextEntry } from '../internal/form-field.ts';
import { useFormProps } from '../internal/form-props.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface PasswordFieldProps extends CorePasswordFieldProps, WebProps<HTMLInputElement>, WebFieldProps {}

export function PasswordField({ defaultValue = '', purpose = 'current', rules, size = 'md', className, id, ref, ...given }: PasswordFieldProps) {
  const field = useFormProps({ ...given, id });
  const messages = useMessages(PasswordFieldTexts);
  const { disabled, props } = useTextEntry({ ...field, defaultValue }, [ref]);
  const [shown, setShown] = useState<boolean>();
  const { ids, aria } = useField(field, { extra: rules !== undefined });
  return (
    <div className={cx('ds-wide', className)}>
      <FieldShell
        {...field}
        ids={ids}
        aside={
          <span className="ds-hidden" role="status">
            {shown === undefined ? '' : shown ? messages.shown : messages.hidden}
          </span>
        }
      >
        <FieldBox size={size} shape={field.shape} status={field.status} disabled={disabled} readOnly={field.readOnly}>
          <input
            {...aria}
            {...props}
            id={ids.control}
            type={shown ? 'text' : 'password'}
            // Şifre yöneticisi eski şifreyi doldurur ya da yenisini önerir. Yapıştırma engellenmez.
            autoComplete={purpose === 'new' ? 'new-password' : 'current-password'}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
          <FieldAction icon={shown ? EyeOffIcon : EyeIcon} label={shown ? messages.hide : messages.show} onPress={() => setShown(!shown)} size={size} inactive={disabled} />
        </FieldBox>
      </FieldShell>
      {rules && (
        <ul id={ids.extra} role="list" className="ds-password-field__rules">
          {rules.map((rule) => (
            <li key={rule.id} className="ds-password-field__rule" data-met={rule.met || undefined}>
              <span className="ds-password-field__mark">
                <Mark icon={CheckCircleIcon} visible={rule.met} tone="correct" />
              </span>
              {rule.label}
              <span className="ds-hidden">, {rule.met ? messages.ruleMet : messages.ruleNotMet}.</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
