import type { FieldsetProps as CoreFieldsetProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { DisabledContext, useDisabled } from '../internal/disabled.ts';
import { FieldMessage, useField } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface FieldsetProps extends CoreFieldsetProps, WebProps<HTMLFieldSetElement>, Pick<WebFieldProps, 'name' | 'form'> {}

export function Fieldset({ legend, description, children, disabled: off, name, form, testID, className, id, ref, ...given }: FieldsetProps) {
  const disabled = useDisabled(off);
  const { status, message, ...field } = useFormProps({ ...given, id, name });
  const { ids, aria } = useField({ label: legend, description, message, status, id: field.id });
  return (
    <fieldset ref={ref} id={ids.control} className={cx('ds-fieldset', 'ds-wide', className)} aria-describedby={aria['aria-describedby']} disabled={disabled} name={name} form={form} data-testid={testID}>
      <legend className="ds-fieldset__legend">{legend}</legend>
      {description && (
        <span id={ids.description} className="ds-fieldset__description">
          {description}
        </span>
      )}
      <div className="ds-fieldset__fields">
        <DisabledContext value={disabled}>{children}</DisabledContext>
      </div>
      <span className="ds-field__foot">
        <FieldMessage id={ids.message} message={message} status={status} />
      </span>
    </fieldset>
  );
}
