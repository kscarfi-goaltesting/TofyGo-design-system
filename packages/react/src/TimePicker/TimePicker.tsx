import { use, useId, useLayoutEffect, useRef, useState } from 'react';
import { minutesOf, parseTypedTime, timeOptions, TimePickerTexts, timeString, useMessages, useTypedValue, type TimePickerProps as CoreTimePickerProps, type TimePickerSize, type TimeString } from '@tofygo/core';
import { CheckIcon, ClockIcon } from '@tofygo/icons';
import { Button } from '../Button/Button.tsx';
import { useAfterPress } from '../internal/after-press.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldAction } from '../internal/field-action.tsx';
import { FieldBox, FieldShell, useField } from '../internal/field.tsx';
import { cx } from '../internal/cx.ts';
import { Mark } from '../internal/Mark.tsx';
import { optionSizes } from '../internal/option-list.tsx';
import { AnchoredLayer } from '../internal/overlay.tsx';
import { usePress } from '../internal/press.ts';
import { PreviewContext } from '../internal/preview.ts';
import { useRoving } from '../internal/roving.ts';
import { TriggerProvider } from '../internal/trigger.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

/** Panel butona değil kutuya hizalanır; odak yine butona döner. */
const boxOf = (button: Element) => (button.closest('.tg-field__box') ?? button).getBoundingClientRect();

export interface TimePickerProps extends CoreTimePickerProps, WebProps<HTMLInputElement>, WebFieldProps {}

export function TimePicker({ value, defaultValue, onChange, min, max, step = 30, size = 'md', disabled: off, readOnly, name, form, required, testID, className, id, ref, ...given }: TimePickerProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(TimePickerTexts);
  const [isOpen, setOpen] = useState(use(PreviewContext));
  const button = useRef<HTMLElement>(null);
  const panel = useId();
  const typed = useTypedValue({
    value,
    defaultValue,
    onChange,
    read: parseTypedTime,
    write: (time) => time,
    refuse: (time) => (min !== undefined && time < min ? messages.tooEarly(min) : max !== undefined && time > max ? messages.tooLate(max) : undefined),
    invalid: messages.invalid,
    say: useAfterPress(),
  });
  const field = { ...given, ...typed.result(given) };
  const { ids, aria } = useField({ ...field, id });
  const choose = (time: string | null) => {
    typed.choose(time);
    setOpen(false);
  };
  const closed = disabled || readOnly;
  return (
    <>
      <FieldShell {...field} ids={ids} className={cx('tg-time-picker', className)}>
        <FieldBox size={size} status={field.status} disabled={disabled} readOnly={readOnly} className="tg-time-picker__box">
          <input
            {...aria}
            ref={ref}
            id={ids.control}
            className="tg-field__control"
            type="text"
            // Rakam klavyesinde ayraç yoktur; "1830" da okunur.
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
            <FieldAction icon={ClockIcon} label={`${messages.open}: ${field.label}`} onPress={() => {}} size={size} inactive={closed} />
          </TriggerProvider>
          {name && <input type="hidden" name={name} form={form} value={typed.value ?? ''} disabled={disabled} />}
        </FieldBox>
      </FieldShell>
      <AnchoredLayer id={panel} className="tg-time-picker__panel" anchor={{ ref: button, isOpen, onOpenChange: setOpen }} title={field.label} placement="bottom start" getTargetRect={boxOf} list>
        <Times label={field.label} value={typed.value} onChange={choose} times={timeOptions({ step, min, max })} size={size} />
        {field.optional && typed.value !== null && (
          <Button variant="quiet" size="sm" fullWidth onPress={() => choose(null)}>
            {messages.clear}
          </Button>
        )}
      </AnchoredLayer>
    </>
  );
}

interface TimesProps {
  label: string;
  value: TimeString | null;
  onChange: (value: TimeString) => void;
  times: readonly TimeString[];
  size: TimePickerSize;
}

/** Saatler. Seçili olan, yoksa şu ana en yakın olan ortada durur ve odağı alır. */
function Times({ label, value, onChange, times, size }: TimesProps) {
  const list = useRef<HTMLDivElement>(null);
  const preview = use(PreviewContext);
  const [middle] = useState(() => nearest(times, value));
  const roving = useRoving({ count: times.length, at: middle });
  useLayoutEffect(() => {
    const box = list.current;
    const row = box?.children[middle];
    if (!box || !(row instanceof HTMLElement)) return;
    box.scrollTop = row.offsetTop - (box.clientHeight - row.offsetHeight) / 2;
    if (!preview) row.focus({ preventScroll: true });
  }, [middle, preview]);
  return (
    <div ref={list} role="listbox" aria-label={label} className="tg-options tg-time-picker__list" onKeyDown={roving.onKeyDown}>
      {times.map((time, index) => (
        <Time key={time} time={time} size={optionSizes[size]} selected={time === value} onPress={() => onChange(time)} {...roving.item(index)} />
      ))}
    </div>
  );
}

/** Yerel saate ya da seçili saate en yakın satır. */
function nearest(times: readonly TimeString[], value: TimeString | null): number {
  const now = new Date();
  const target = minutesOf(value ?? timeString(now.getHours(), now.getMinutes()));
  const after = times.findIndex((time) => minutesOf(time) >= target);
  return after === -1 ? Math.max(0, times.length - 1) : after;
}

interface TimeProps extends ReturnType<ReturnType<typeof useRoving>['item']> {
  time: TimeString;
  size: string;
  selected: boolean;
  onPress: () => void;
}

function Time({ time, size, selected, onPress, ref, tabIndex, onFocus }: TimeProps) {
  const { props } = usePress<HTMLButtonElement>({ onPress, sound: 'select', ref });
  return (
    <button {...props} type="button" role="option" aria-selected={selected} className="tg-option tg-press" data-size={size} tabIndex={tabIndex} onFocus={onFocus}>
      <span className="tg-option__text">{time}</span>
      <Mark icon={CheckIcon} visible={selected} tone="primary" />
    </button>
  );
}
