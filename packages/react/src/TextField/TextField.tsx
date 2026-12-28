import type { InputHTMLAttributes } from 'react';
import type { TextFieldKind, TextFieldProps as CoreTextFieldProps } from '@ds/core';
import { Icon } from '../Icon/Icon.tsx';
import { CharactersLeft, FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { useTextEntry } from '../internal/form-field.ts';
import { useFormProps } from '../internal/form-props.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface TextFieldProps extends CoreTextFieldProps, WebProps<HTMLInputElement>, WebFieldProps {}

/** Doğru klavye ve doğru yazım davranışı. */
const kinds: Record<TextFieldKind, InputHTMLAttributes<HTMLInputElement>> = {
  text: { type: 'text' },
  email: { type: 'email', autoCapitalize: 'none', spellCheck: false },
  phone: { type: 'tel', spellCheck: false },
  url: { type: 'url', autoCapitalize: 'none', spellCheck: false },
};

export function TextField({ defaultValue = '', kind = 'text', autoComplete, icon, suffix, size, className, id, ref, ...given }: TextFieldProps) {
  const field = useFormProps({ ...given, id });
  const { left, disabled, props } = useTextEntry({ ...field, defaultValue }, [ref]);
  const { ids, aria } = useField(field, { suffix: Boolean(suffix), extra: left !== undefined });
  return (
    <FieldShell {...field} ids={ids} className={className} aside={<CharactersLeft id={ids.extra} left={left} />}>
      <FieldBox size={size} shape={field.shape} status={field.status} disabled={disabled} readOnly={field.readOnly}>
        {icon && <Icon icon={icon} tone={disabled ? 'inherit' : 'soft'} />}
        <input
          {...kinds[kind]}
          {...aria}
          {...props}
          id={ids.control}
          autoComplete={autoComplete ?? props.autoComplete}
        />
        {suffix && (
          <span id={ids.suffix} className="ds-field__suffix">
            {suffix}
          </span>
        )}
      </FieldBox>
    </FieldShell>
  );
}
