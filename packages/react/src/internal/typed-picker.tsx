import { use, useId, useRef, useState, type ReactNode } from 'react';
import { useTypedValue, type DatePickerSize, type FieldProps, type ShapedProps, type TypedValueOptions } from '@ds/core';
import type { IconData } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { cx } from './cx.ts';
import { useDisabled } from './disabled.ts';
import { FieldAction } from './field-action.tsx';
import { FieldBox, FieldShell, useField, useWrongStatus } from './field.tsx';
import { useAfterPress, useFormField } from './form-field.ts';
import { useFormProps } from './form-props.ts';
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
  /** `clear` verilmezse silme butonunu panelin içi çizer. */
  messages: { invalid: string; format: string; open: string; clear?: string };
  size: DatePickerSize;
  /** Paneldeki liste kenardan kenara uzanır, silme butonu da öyle. */
  list?: boolean | undefined;
  /** İki uçlu alan: her ucun kendi girişi ve adı vardır, `after` girişten sonraki sözdür. `read` ve `write` iki ucun yazısını satır sonuyla ayırır. */
  ends?: readonly { label: string; after: string }[] | undefined;
  testID?: string | undefined;
  /** Panelin içi. Seçince panel kapanır; `stay` açık tutar. */
  children: (value: string | null, choose: (value: string | null, stay?: boolean) => void, close: () => void) => ReactNode;
}

/** DatePicker, DateRangePicker ve TimePicker'ın ortak gövdesi: elle yazılan alan, yanında seçme butonu ve altında açılan panel. */
export function TypedPicker({ value, defaultValue, onChange, read, write, refuse, root, icon, messages, size, shape, list, ends, children, disabled: off, readOnly, name, form, required, testID, className, id, ref, ...shell }: TypedPickerProps) {
  const given = useFormProps({ ...shell, id, name, onChange });
  const disabled = useDisabled(off);
  const [isOpen, setOpen] = useState(use(PreviewContext));
  const button = useRef<HTMLElement>(null);
  const panel = useId();
  const typed = useTypedValue({ name: given.formKey, value, defaultValue, onChange: given.onChange, read, write, refuse, invalid: messages.invalid, wrong: useWrongStatus(), say: useAfterPress() });
  const field = { ...given, ...typed.result(given) };
  const { ids, aria } = useField(field);
  const close = () => setOpen(false);
  const choose = (next: string | null, stay = false) => {
    typed.choose(next);
    if (!stay) close();
  };
  const closed = disabled || readOnly;
  const first = useFormField<HTMLInputElement>(typed.reset, [ref], typed.problem ?? '');
  const texts = ends ? typed.text.split('\n') : [typed.text];
  const idOf = (at: number) => (at === 0 ? ids.control : `${ids.control}-${at}`);
  const entry = (at: number, end?: string) => (
    <input
      {...aria}
      ref={at === 0 ? first : undefined}
      id={idOf(at)}
      // Ucun adı alanın adıyla birlikte okunur: "Report days First day".
      {...(end && { 'aria-label': end, 'aria-labelledby': `${ids.label} ${idOf(at)}` })}
      className="ds-field__control"
      type="text"
      // Rakam klavyesinde ayraç yoktur; "12232026" ve "1830" da okunur.
      inputMode="numeric"
      autoComplete="off"
      placeholder={messages.format}
      value={texts[at] ?? ''}
      // Firefox kendi balonunu ancak giriş, yazma olayı ona ulaşmadan düzeldiyse kapatır. Açık kalan balon alttaki butonu örter.
      onInputCapture={({ currentTarget }) => currentTarget.setCustomValidity('')}
      onChange={({ target }) => typed.type(ends ? ends.map((_, index) => (index === at ? target.value : (texts[index] ?? ''))).join('\n') : target.value)}
      onBlur={({ relatedTarget, currentTarget }) => {
        // Bir uçtan öbürüne geçen kişi yazmayı bitirmedi.
        const box = currentTarget.closest('.ds-field__box');
        if (!(relatedTarget instanceof HTMLInputElement && box?.contains(relatedTarget))) typed.commit();
      }}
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
      data-testid={at === 0 ? testID : undefined}
    />
  );
  return (
    <>
      <FieldShell {...field} ids={ids} hug className={cx(root, className)}>
        <FieldBox size={size} shape={shape} status={field.status} disabled={disabled} readOnly={readOnly} className={`${root}__box`}>
          {ends ? (
            <span className={`${root}__ends`}>
              {ends.map((end, at) => (
                <span key={end.label} className={`${root}__end`}>
                  {entry(at, end.label)}
                  {end.after && <span aria-hidden>{end.after}</span>}
                </span>
              ))}
            </span>
          ) : (
            entry(0)
          )}
          <TriggerProvider value={{ ref: button, onPress: () => setOpen(!isOpen), props: { 'aria-haspopup': 'dialog', 'aria-expanded': isOpen, 'aria-controls': isOpen ? panel : undefined } }}>
            <FieldAction icon={icon} label={`${messages.open}: ${field.label}`} onPress={() => {}} size={size} inactive={closed} />
          </TriggerProvider>
          {name && <input type="hidden" name={name} form={form} value={typed.value ?? ''} disabled={disabled} />}
        </FieldBox>
      </FieldShell>
      <AnchoredLayer id={panel} className={`${root}__panel`} anchor={{ ref: button, isOpen, onOpenChange: setOpen }} title={field.label} placement="bottom start" getTargetRect={boxOf} list={list}>
        {children(typed.value, choose, close)}
        {messages.clear && field.optional && typed.value !== null && (
          <Button variant="quiet" size="sm" fullWidth={list} onPress={() => choose(null)}>
            {messages.clear}
          </Button>
        )}
      </AnchoredLayer>
    </>
  );
}
