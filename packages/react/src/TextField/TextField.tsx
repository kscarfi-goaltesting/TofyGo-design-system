import type { InputHTMLAttributes } from 'react';
import { TextFieldTexts, useControllableState, useMessages, type TextFieldKind, type TextFieldProps as CoreTextFieldProps } from '@tofygo/core';
import { Icon } from '../Icon/Icon.tsx';
import { useTofy } from '../TofyProvider/context.ts';
import { useAfterPress } from '../internal/after-press.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface TextFieldProps extends CoreTextFieldProps, WebProps<HTMLInputElement>, WebFieldProps {}

/** Doğru klavye ve doğru yazım davranışı. */
const kinds: Record<TextFieldKind, InputHTMLAttributes<HTMLInputElement>> = {
  text: { type: 'text' },
  email: { type: 'email', autoCapitalize: 'none', spellCheck: false },
  phone: { type: 'tel', spellCheck: false },
  url: { type: 'url', autoCapitalize: 'none', spellCheck: false },
};

export function TextField({
  value,
  defaultValue = '',
  onChange,
  onBlur,
  onSubmit,
  placeholder,
  kind = 'text',
  autoComplete,
  maxLength,
  icon,
  suffix,
  lang,
  size,
  disabled: off,
  readOnly,
  name,
  form,
  required,
  testID,
  className,
  id,
  ref,
  ...field
}: TextFieldProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(TextFieldTexts);
  const { audience } = useTofy();
  const afterPress = useAfterPress();
  const [text, setText] = useControllableState({ value, defaultValue, onChange });
  const left = maxLength === undefined ? undefined : maxLength - text.length;
  const { ids, aria } = useField({ ...field, id }, { suffix: Boolean(suffix), extra: left !== undefined });
  return (
    <FieldShell
      {...field}
      ids={ids}
      className={className}
      aside={
        left !== undefined && (
          <span id={ids.extra} className="tg-field__aside">
            {messages.charactersLeft(left)}
          </span>
        )
      }
    >
      <FieldBox size={size} status={field.status} disabled={disabled} readOnly={readOnly}>
        {icon && <Icon icon={icon} tone="soft" />}
        <input
          {...kinds[kind]}
          {...aria}
          ref={ref}
          id={ids.control}
          className="tg-field__control"
          value={text}
          onChange={(event) => setText(event.target.value)}
          onBlur={() => onBlur && afterPress(() => onBlur(text))}
          onKeyDown={(event) => {
            // Harf birleştiren klavyede (IME) Enter kelimeyi onaylar, formu göndermez.
            if (event.key === 'Enter' && !event.nativeEvent.isComposing) onSubmit?.(text);
          }}
          enterKeyHint={onSubmit && 'done'}
          placeholder={placeholder}
          // Çocuk ekranında tarayıcı eski yanıtları önermesin.
          autoComplete={autoComplete ?? (audience === 'child' ? 'off' : undefined)}
          maxLength={maxLength}
          disabled={disabled}
          readOnly={readOnly}
          lang={lang}
          name={name}
          form={form}
          required={required}
          data-testid={testID}
        />
        {suffix && (
          <span id={ids.suffix} className="tg-field__suffix">
            {suffix}
          </span>
        )}
      </FieldBox>
    </FieldShell>
  );
}
