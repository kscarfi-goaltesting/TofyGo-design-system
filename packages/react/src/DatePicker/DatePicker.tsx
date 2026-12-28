import { useRef } from 'react';
import { CalendarTexts, DatePickerTexts, formatDay, isDayInRange, parseTypedDay, useLocale, useMessages, type CalendarProps as CoreCalendarProps, type DatePickerProps as CoreDatePickerProps } from '@ds/core';
import { CalendarIcon } from '@ds/icons';
import { Calendar } from '../Calendar/Calendar.tsx';
import { useDayFocus } from '../internal/day-focus.ts';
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
      root="ds-date-picker"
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

/** Açılan takvim. */
function Panel(props: Pick<CoreCalendarProps, 'label' | 'value' | 'onChange' | 'min' | 'max' | 'isUnavailable'>) {
  const calendar = useRef<HTMLDivElement>(null);
  useDayFocus(calendar);
  return <Calendar {...props} ref={calendar} />;
}
