import { use, useEffect, useRef } from 'react';
import { CalendarTexts, DatePickerTexts, formatDay, isDayInRange, parseTypedDay, useLocale, useMessages, type CalendarProps as CoreCalendarProps, type DatePickerProps as CoreDatePickerProps } from '@tofygo/core';
import { CalendarIcon } from '@tofygo/icons';
import { Calendar } from '../Calendar/Calendar.tsx';
import { PreviewContext } from '../internal/preview.ts';
import { TypedPicker } from '../internal/typed-picker.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface DatePickerProps extends CoreDatePickerProps, WebProps<HTMLInputElement>, WebFieldProps {}

export function DatePicker({ min, max, isUnavailable, size = 'md', ...field }: DatePickerProps) {
  const messages = useMessages(DatePickerTexts);
  const calendarMessages = useMessages(CalendarTexts);
  const { locale } = useLocale();
  return (
    <TypedPicker
      {...field}
      root="tg-date-picker"
      icon={CalendarIcon}
      messages={messages}
      size={size}
      read={(text) => parseTypedDay(text, locale)}
      write={(day) => formatDay(day, locale, 'numeric')}
      refuse={(day) => {
        if (!isDayInRange(day, min)) return messages.tooEarly(formatDay(min!, locale));
        if (!isDayInRange(day, undefined, max)) return messages.tooLate(formatDay(max!, locale));
        return isUnavailable?.(day) ? calendarMessages.unavailable : undefined;
      }}
    >
      {(value, choose) => <Panel label={field.label} value={value} onChange={choose} min={min} max={max} isUnavailable={isUnavailable} />}
    </TypedPicker>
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
