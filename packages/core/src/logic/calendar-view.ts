import { useState } from 'react';
import type { CalendarProps } from '../components/Calendar.ts';
import { useControllableState } from './controllable.ts';
import { addMonths, clampDay, dayString, daysInMonth, formatDay, isDayInRange, monthNames, today, type DayString } from './date-time.ts';
import type { Locale } from './locale.ts';

/** Dar biçimde o an seçilen parça. */
export type CalendarPart = 'day' | 'month' | 'year';

const pageYears = 12;
const monthOf = (day: DayString) => day.slice(0, 7);
const yearOf = (day: DayString) => Number(day.slice(0, 4));
/** Her parçada bir ok kaç ay götürür. */
const strides: Record<CalendarPart, number> = { day: 1, month: 12, year: 12 * pageYears };

/** Takvimin durumu: seçilen gün, bakılan ay ve dar biçimdeki parça. */
export function useCalendarView({ value, defaultValue, onChange, min, max, isUnavailable }: Pick<CalendarProps, 'value' | 'defaultValue' | 'onChange' | 'min' | 'max' | 'isUnavailable'>, locale: Locale) {
  const [picked, setPicked] = useControllableState<DayString | null>({ value, defaultValue: defaultValue ?? null, onChange: onChange && ((day) => day !== null && onChange(day)) });
  const [cursor, setCursor] = useState(() => clampDay(picked ?? today(), min, max));
  const [seen, setSeen] = useState(picked);
  const [part, setPart] = useState<CalendarPart>('day');
  const [way, setWay] = useState<'before' | 'after'>();
  const [asked, setAsked] = useState<DayString | null>(null);

  const look = (day: DayString) => {
    setAsked(isUnavailable?.(day) ? day : null);
    if (day === cursor) return;
    if (monthOf(day) !== monthOf(cursor)) setWay(day < cursor ? 'before' : 'after');
    setCursor(day);
  };
  // Değer dışarıdan değişti: takvim o aya geçer.
  if (seen !== picked) {
    setSeen(picked);
    if (picked) look(clampDay(picked, min, max));
  }

  const year = yearOf(cursor);
  const firstYear = year - (year % pageYears);
  const step = (by: -1 | 1) => look(clampDay(addMonths(cursor, by * strides[part]), min, max));
  const limit = part === 'day' ? monthOf : part === 'month' ? yearOf : (day: DayString) => Math.floor(yearOf(day) / pageYears);
  const inRange = (from: DayString, to: DayString) => (max === undefined || from <= max) && (min === undefined || to >= min);
  const choice = (key: string, label: string, name: string, to: DayString, open: boolean) => ({ key, label, name, open, selected: monthOf(to) === monthOf(cursor), go: () => look(clampDay(to, min, max)) });
  const months = monthNames(locale).map((label, index) => {
    const first = dayString(year, index + 1, 1);
    return choice(first, label, formatDay(first, locale, 'month'), addMonths(cursor, index + 1 - Number(cursor.slice(5, 7))), inRange(first, dayString(year, index + 1, daysInMonth(year, index + 1))));
  });
  const years = Array.from({ length: pageYears }, (_, index) => {
    const each = firstYear + index;
    return choice(String(each), String(each), String(each), addMonths(cursor, (each - year) * 12), inRange(dayString(each, 1, 1), dayString(each, 12, 31)));
  });

  return {
    picked,
    cursor,
    part,
    setPart: (next: CalendarPart) => {
      setWay(undefined);
      setPart(next);
    },
    /** Yeni ay hangi yandan geldi? */
    way,
    title: part === 'day' ? formatDay(cursor, locale, 'month') : part === 'month' ? String(year) : `${firstYear} - ${firstYear + pageYears - 1}`,
    canPrevious: min === undefined || limit(cursor) > limit(min),
    canNext: max === undefined || limit(cursor) < limit(max),
    step,
    look,
    pick: (day: DayString) => {
      look(day);
      setPicked(day);
    },
    /** Seçilemeyen bir güne gelindi: nedeni yazılır. */
    asksUnavailable: asked !== null && monthOf(asked) === monthOf(cursor),
    stateOf: (day: DayString) => ({ day, inRange: isDayInRange(day, min, max), unavailable: isUnavailable?.(day) ?? false, selected: day === picked, today: day === today() }),
    choices: part === 'year' ? years : months,
  };
}
