import type { CSSProperties } from 'react';
import { realLimit, type TextareaProps as CoreTextareaProps } from '@ds/core';
import { CharactersLeft, FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { useTextEntry } from '../internal/form-field.ts';
import { useFormProps } from '../internal/form-props.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface TextareaProps extends CoreTextareaProps, WebProps<HTMLTextAreaElement>, WebFieldProps {}

export function Textarea({ defaultValue = '', minRows, maxRows, size = 'md', className, id, ref, ...given }: TextareaProps) {
  const field = useFormProps({ ...given, id });
  const least = realLimit(minRows) ?? 3;
  const { text, left, disabled, props } = useTextEntry({ ...field, defaultValue }, [ref]);
  const { ids, aria } = useField(field, { extra: left !== undefined });
  return (
    <FieldShell {...field} ids={ids} className={className} aside={<CharactersLeft id={ids.extra} left={left} />}>
      <FieldBox size={size} status={field.status} disabled={disabled} readOnly={field.readOnly} multiline className="ds-textarea__box">
        <span className="ds-textarea__grow" data-text={text || field.placeholder} style={{ '--_rows': least, '--_most': Math.max(least, realLimit(maxRows) ?? 8) } as CSSProperties}>
          <textarea
            {...aria}
            {...props}
            id={ids.control}
            className="ds-field__control ds-textarea__control"
            rows={1}
          />
        </span>
      </FieldBox>
    </FieldShell>
  );
}
