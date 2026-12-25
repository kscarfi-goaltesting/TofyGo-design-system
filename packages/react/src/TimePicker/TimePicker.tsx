import { use, useLayoutEffect, useRef, useState } from 'react';
import { minutesOf, parseTypedTime, timeOptions, TimePickerTexts, timeString, useMessages, type TimePickerProps as CoreTimePickerProps, type TimePickerSize, type TimeString } from '@ds/core';
import { CheckIcon, ClockIcon } from '@ds/icons';
import { Mark } from '../internal/Mark.tsx';
import { optionSizes } from '../internal/option-list.tsx';
import { usePress } from '../internal/press.ts';
import { PreviewContext } from '../internal/preview.ts';
import { useRoving } from '../internal/roving.ts';
import { TypedPicker } from '../internal/typed-picker.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface TimePickerProps extends CoreTimePickerProps, WebProps<HTMLInputElement>, WebFieldProps {}

export function TimePicker({ min, max, step = 30, size = 'md', ...field }: TimePickerProps) {
  const messages = useMessages(TimePickerTexts);
  return (
    <TypedPicker
      {...field}
      root="ds-time-picker"
      icon={ClockIcon}
      messages={messages}
      size={size}
      list
      read={parseTypedTime}
      write={(time) => time}
      refuse={(time) => (min !== undefined && time < min ? messages.tooEarly(min) : max !== undefined && time > max ? messages.tooLate(max) : undefined)}
    >
      {(value, choose) => <Times label={field.label} value={value} onChange={choose} times={timeOptions({ step, min, max })} size={size} />}
    </TypedPicker>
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
    // Üstten tam satırla başlar, alttaki satır yarım kalır: liste 20:00'de bitmiş görünmesin.
    box.scrollTop = row.offsetTop - Math.round((box.clientHeight / row.offsetHeight - 1) / 2) * row.offsetHeight;
    if (!preview) row.focus({ preventScroll: true });
  }, [middle, preview]);
  return (
    <div ref={list} role="listbox" aria-label={label} className="ds-options ds-time-picker__list" data-size={optionSizes[size]} onKeyDown={roving.onKeyDown}>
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
  const { props } = usePress<HTMLButtonElement>({ onPress, moment: 'select', ref });
  return (
    <button {...props} type="button" role="option" aria-selected={selected} className="ds-option ds-press" data-size={size} tabIndex={tabIndex} onFocus={onFocus}>
      <span className="ds-option__text">{time}</span>
      <Mark icon={CheckIcon} visible={selected} tone="primary" />
    </button>
  );
}
