import { use, useId, useRef, useState, type ReactNode } from 'react';
import { useTypedValue, type DatePickerSize, type FieldProps, type ShapedProps, type TypedValueOptions } from '@ds/core';
import type { IconData } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { cx } from './cx.ts';
import { useDisabled } from './disabled.ts';
import { FieldAction } from './field-action.tsx';
import { FieldBox, FieldShell, useField, useWrongStatus } from './field.tsx';
import { useAfterPress, useFormField } from './form-field.ts';
import { AnchoredLayer } from './overlay.tsx';
import { PreviewContext } from './preview.ts';
import { TriggerProvider } from './trigger.tsx';
import type { WebFieldProps, WebProps } from './web-props.ts';

/** Panel butona değil kutuya hizalanır; odak yine butona döner. */
const boxOf = (button: Element) => (button.closest('.ds-field__box') ?? button).getBoundingClientRect();

export interface TypedPickerProps extends FieldProps, ShapedProps, WebProps<HTMLInputElement>, WebFieldProps, Pick<TypedValueOptions, 'value' | 'defaultValue' | 'onChange' | 'read' | 'write' | 'refuse'> {
  /** Sınıf adı: `ds-date-picker`. */
  root: string;
  icon: IconData;
  messages: { invalid: string; format: string; open: string; clear: string };
  size: DatePickerSize;
  /** Paneldeki liste kenardan kenara uzanır, silme butonu da öyle. */
  list?: boolean | undefined;
  testID?: string | undefined;
  /** Panelin içi. */
  children: (value: string | null, choose: (value: string) => void) => ReactNode;
}

/** DatePicker ve TimePicker'ın ortak gövdesi: elle yazılan alan, yanında seçme butonu ve altında açılan panel. */
export function TypedPicker({ value, defaultValue, onChange, read, write, refuse, root, icon, messages, size, shape, list, children, disabled: off, readOnly, name, form, required, testID, className, id, ref, ...given }: TypedPickerProps) {
  const disabled = useDisabled(off);
  const [isOpen, setOpen] = useState(use(PreviewContext));
  const button = useRef<HTMLElement>(null);
  const panel = useId();
  const typed = useTypedValue({ value, defaultValue, onChange, read, write, refuse, invalid: messages.invalid, wrong: useWrongStatus(), say: useAfterPress() });
  const field = { ...given, ...typed.result(given) };
  const { ids, aria } = useField({ ...field, id });
  const choose = (next: string | null) => {
    typed.choose(next);
    setOpen(false);
  };
  const closed = disabled || readOnly;
  return (
    <>
      <FieldShell {...field} ids={ids} className={cx(root, className)}>
        <FieldBox size={size} shape={shape} status={field.status} disabled={disabled} readOnly={readOnly} className={`${root}__box`}>
          <input
            {...aria}
            ref={useFormField(typed.reset, [ref], typed.problem ?? '')}
            id={ids.control}
            className="ds-field__control"
            type="text"
            // Rakam klavyesinde ayraç yoktur; "12232026" ve "1830" da okunur.
            inputMode="numeric"
            autoComplete="off"
            placeholder={messages.format}
            value={typed.text}
            onChange={(event) => typed.type(event.target.value)}
            onBlur={typed.commit}
            onKeyDown={(event) => {
              if (event.key === 'Enter') typed.commit();
              if (event.key !== 'ArrowDown' || !event.altKey || closed) return;
              event.preventDefault();
              typed.commit();
              setOpen(true);
            }}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            form={form}
            data-testid={testID}
          />
          <TriggerProvider value={{ ref: button, onPress: () => setOpen(!isOpen), props: { 'aria-haspopup': 'dialog', 'aria-expanded': isOpen, 'aria-controls': isOpen ? panel : undefined } }}>
            <FieldAction icon={icon} label={`${messages.open}: ${field.label}`} onPress={() => {}} size={size} inactive={closed} />
          </TriggerProvider>
          {name && <input type="hidden" name={name} form={form} value={typed.value ?? ''} disabled={disabled} />}
        </FieldBox>
      </FieldShell>
      <AnchoredLayer id={panel} className={`${root}__panel`} anchor={{ ref: button, isOpen, onOpenChange: setOpen }} title={field.label} placement="bottom start" getTargetRect={boxOf} list={list}>
        {children(typed.value, choose)}
        {field.optional && typed.value !== null && (
          <Button variant="quiet" size="sm" fullWidth={list} onPress={() => choose(null)}>
            {messages.clear}
          </Button>
        )}
      </AnchoredLayer>
    </>
  );
}
