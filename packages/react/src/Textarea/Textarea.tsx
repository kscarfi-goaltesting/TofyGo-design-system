import type { CSSProperties } from 'react';
import { TextFieldTexts, useControllableState, useMessages, type TextareaProps as CoreTextareaProps } from '@tofygo/core';
import { useTofy } from '../TofyProvider/context.ts';
import { useAfterPress } from '../internal/after-press.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface TextareaProps extends CoreTextareaProps, WebProps<HTMLTextAreaElement>, WebFieldProps {}

export function Textarea({
  value,
  defaultValue = '',
  onChange,
  onBlur,
  placeholder,
  minRows = 3,
  maxRows = 8,
  maxLength,
  lang,
  size = 'md',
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
}: TextareaProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(TextFieldTexts);
  const { audience } = useTofy();
  const afterPress = useAfterPress();
  const [text, setText] = useControllableState({ value, defaultValue, onChange });
  const left = maxLength === undefined ? undefined : Math.max(0, maxLength - text.length);
  const { ids, aria } = useField({ ...field, id }, { extra: left !== undefined });
  return (
    <FieldShell
      {...field}
      ids={ids}
      className={className}
      aside={
        left !== undefined && (
          <>
            <span id={ids.extra} className="tg-field__aside">
              {messages.charactersLeft(left)}
            </span>
            {/* Her harfte değil, yalnızca alan dolunca söylenir: yazılan harfin neden gelmediği anlaşılsın. */}
            <span className="tg-hidden" role="status">
              {left === 0 ? messages.charactersLeft(0) : ''}
            </span>
          </>
        )
      }
    >
      <FieldBox size={size} status={field.status} disabled={disabled} readOnly={readOnly} multiline className="tg-textarea__box">
        <span className="tg-textarea__grow" data-text={text || placeholder} style={{ '--_rows': minRows, '--_most': Math.max(minRows, maxRows) } as CSSProperties}>
          <textarea
            {...aria}
            ref={ref}
            id={ids.control}
            className="tg-field__control tg-textarea__control"
            rows={1}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onBlur={() => onBlur && afterPress(() => onBlur(text))}
            placeholder={placeholder}
            // Çocuk ekranında tarayıcı eski yanıtları önermesin.
            autoComplete={audience === 'child' ? 'off' : undefined}
            maxLength={maxLength}
            disabled={disabled}
            readOnly={readOnly}
            lang={lang}
            name={name}
            form={form}
            required={required}
            data-testid={testID}
          />
        </span>
      </FieldBox>
    </FieldShell>
  );
}
