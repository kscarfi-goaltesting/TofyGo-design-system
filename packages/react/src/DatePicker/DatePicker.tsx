import { use, useEffect, useId, useRef, useState } from 'react';
import { CalendarTexts, DatePickerTexts, formatDay, isDayInRange, parseTypedDay, useLocale, useMessages, useTypedValue, type CalendarProps as CoreCalendarProps, type DatePickerProps as CoreDatePickerProps } from '@tofygo/core';
import { CalendarIcon } from '@tofygo/icons';
import { Button } from '../Button/Button.tsx';
import { Calendar } from '../Calendar/Calendar.tsx';
import { useAfterPress } from '../internal/after-press.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldAction } from '../internal/field-action.tsx';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { cx } from '../internal/cx.ts';
import { AnchoredLayer } from '../internal/overlay.tsx';
import { PreviewContext } from '../internal/preview.ts';
import { TriggerProvider } from '../internal/trigger.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

/** Panel butona değil kutuya hizalanır; odak yine butona döner. */
const boxOf = (button: Element) => (button.closest('.tg-field__box') ?? button).getBoundingClientRect();

export interface DatePickerProps extends CoreDatePickerProps, WebProps<HTMLInputElement>, WebFieldProps {}

export function DatePicker({ value, defaultValue, onChange, min, max, isUnavailable, size = 'md', disabled: off, readOnly, name, form, required, testID, className, id, ref, ...given }: DatePickerProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(DatePickerTexts);
  const calendarMessages = useMessages(CalendarTexts);
  const { locale } = useLocale();
  const [isOpen, setOpen] = useState(use(PreviewContext));
  const button = useRef<HTMLElement>(null);
  const panel = useId();
  const typed = useTypedValue({
    value,
    defaultValue,
    onChange,
    read: (text) => parseTypedDay(text, locale),
    write: (day) => formatDay(day, locale, 'numeric'),
    refuse: (day) => {
      if (!isDayInRange(day, min)) return messages.tooEarly(formatDay(min!, locale));
      if (!isDayInRange(day, undefined, max)) return messages.tooLate(formatDay(max!, locale));
      return isUnavailable?.(day) ? calendarMessages.unavailable : undefined;
    },
    invalid: messages.invalid,
    say: useAfterPress(),
  });
  const field = { ...given, ...typed.result(given) };
  const { ids, aria } = useField({ ...field, id });
  const choose = (day: string | null) => {
    typed.choose(day);
    setOpen(false);
  };
  const closed = disabled || readOnly;
  return (
    <>
      <FieldShell {...field} ids={ids} className={cx('tg-date-picker', className)}>
        <FieldBox size={size} status={field.status} disabled={disabled} readOnly={readOnly} className="tg-date-picker__box">
          <input
            {...aria}
            ref={ref}
            id={ids.control}
            className="tg-field__control"
            type="text"
            // Rakam klavyesinde ayraç yoktur; "12232026" da okunur.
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
            <FieldAction icon={CalendarIcon} label={`${messages.open}: ${field.label}`} onPress={() => {}} size={size} inactive={closed} />
          </TriggerProvider>
          {name && <input type="hidden" name={name} form={form} value={typed.value ?? ''} disabled={disabled} />}
        </FieldBox>
      </FieldShell>
      <AnchoredLayer id={panel} className="tg-date-picker__panel" anchor={{ ref: button, isOpen, onOpenChange: setOpen }} title={field.label} placement="bottom start" getTargetRect={boxOf}>
        <Panel label={field.label} value={typed.value} onChange={choose} min={min} max={max} isUnavailable={isUnavailable} />
        {field.optional && typed.value !== null && (
          <Button variant="quiet" size="sm" onPress={() => choose(null)}>
            {messages.clear}
          </Button>
        )}
      </AnchoredLayer>
    </>
  );
}

/** Açılan takvim. Odak seçili güne geçer: ok tuşları hemen çalışır. */
function Panel(props: Pick<CoreCalendarProps, 'label' | 'value' | 'onChange' | 'min' | 'max' | 'isUnavailable'>) {
  const calendar = useRef<HTMLDivElement>(null);
  const preview = use(PreviewContext);
  useEffect(() => {
    if (!preview) calendar.current?.querySelector<HTMLElement>('.tg-calendar__day[tabindex="0"]')?.focus({ preventScroll: true });
  }, [preview]);
  return <Calendar {...props} ref={calendar} />;
}
