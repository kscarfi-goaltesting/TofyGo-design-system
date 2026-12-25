import { use, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { parseDate, type CalendarDate } from '@internationalized/date';
import { CalendarCell, CalendarGrid, CalendarGridBody, CalendarGridHeader, CalendarHeaderCell } from 'react-aria-components/Calendar';
import { I18nProvider } from 'react-aria-components/I18nProvider';
import { RangeCalendar, RangeCalendarStateContext } from 'react-aria-components/RangeCalendar';
import { CalendarTexts, DatePickerTexts, DateRangePickerTexts, formatDay, isDayInRange, parseTypedDay, placeInRange, rangeLength, today, useLocale, useMessages, useMoment, weekdayIndex, weekdayNames, type DateRangePickerProps as CoreDateRangePickerProps, type DayRange, type DayString } from '@ds/core';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon, InfoIcon } from '@ds/icons';
import { Chip } from '../Chip/Chip.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { ScrollArea } from '../ScrollArea/ScrollArea.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { useAtLeast } from '../internal/at-least.ts';
import { useNarrowBox } from '../internal/narrow.ts';
import { useNarrowWindow } from '../internal/overlay.tsx';
import { PanelFoot } from '../internal/panel-foot.tsx';
import { PreviewContext } from '../internal/preview.ts';
import { TypedPicker } from '../internal/typed-picker.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface DateRangePickerProps extends CoreDateRangePickerProps, WebProps<HTMLInputElement>, WebFieldProps {}

/** Alan tek bir yazı tutar: iki gün, arada eğik çizgi. Formda da böyle gönderilir. */
const join = ({ start, end }: DayRange) => `${start}/${end}`;
const split = (text: string): DayRange => {
  const [start = '', end = ''] = text.split('/');
  return { start, end };
};

export function DateRangePicker({ value, defaultValue, onChange, min, max, isUnavailable, presets = [], size = 'md', ...field }: DateRangePickerProps) {
  useAdultOnly('DateRangePicker');
  const messages = useMessages(DateRangePickerTexts);
  const { format, invalid, tooEarly, tooLate } = useMessages(DatePickerTexts);
  const { unavailable } = useMessages(CalendarTexts);
  const { locale } = useLocale();
  const write = (day: DayString) => formatDay(day, locale, 'numeric');
  const refuseDay = (day: DayString) => {
    if (!isDayInRange(day, min)) return tooEarly(formatDay(min!, locale));
    if (!isDayInRange(day, undefined, max)) return tooLate(formatDay(max!, locale));
    return isUnavailable?.(day) ? unavailable : undefined;
  };
  const refuse = (text: string) => {
    const { start, end } = split(text);
    if (!start || !end) return messages.incomplete;
    return end < start ? messages.reversed : (refuseDay(start) ?? refuseDay(end));
  };
  // İki tarihin arasındaki ve sonundaki söz, cümlenin kendisinden: "… to …", "… ile … arası".
  const [, between = '', after = ''] = messages.value('\n', '\n').split('\n');
  return (
    <TypedPicker
      {...field}
      root="ds-date-range-picker"
      icon={CalendarIcon}
      messages={{ format, invalid, open: messages.open }}
      size={size}
      ends={[
        { label: messages.start, after: between.trim() },
        { label: messages.end, after: after.trim() },
      ]}
      value={value && join(value)}
      defaultValue={defaultValue && join(defaultValue)}
      onChange={onChange && ((next) => onChange(next === null ? null : split(next)))}
      read={(text) => {
        const days = text.split('\n').map((each) => (each.trim() === '' ? '' : parseTypedDay(each, locale)));
        return days.includes(null) ? null : days.join('/');
      }}
      write={(text) => {
        const { start, end } = split(text);
        return `${write(start)}\n${write(end)}`;
      }}
      refuse={refuse}
    >
      {(held, choose, close) => (
        <Panel
          label={field.label}
          value={held === null ? null : split(held)}
          min={min}
          max={max}
          isUnavailable={isUnavailable}
          presets={presets.map((preset) => ({ ...preset, disabled: refuse(join(preset.value)) !== undefined }))}
          onChoose={(range, stay) => choose(range && join(range), stay)}
          onDone={close}
        />
      )}
    </TypedPicker>
  );
}

const watchSize = (notify: () => void) => {
  window.addEventListener('resize', notify);
  return () => window.removeEventListener('resize', notify);
};
/** Tarayıcının yazısı en az bir buçuk kat büyütülmüş mü? */
const hasLargeText = () => parseFloat(getComputedStyle(document.documentElement).fontSize) >= 24;

interface PanelProps extends Pick<CoreDateRangePickerProps, 'label' | 'min' | 'max' | 'isUnavailable'> {
  value: DayRange | null;
  presets: readonly { label: string; value: DayRange; disabled: boolean }[];
  /** `stay` paneli açık tutar: seçilen gün sayısı altta yazar. */
  onChoose: (range: DayRange | null, stay?: boolean) => void;
  onDone: () => void;
}

/** Açılan takvim. İlk basış başlangıçtır, ikincisi bitiş; yarım kalan seçim panelle birlikte gider. */
function Panel({ label, value, min, max, isUnavailable, presets, onChoose, onDone }: PanelProps) {
  const messages = useMessages(DateRangePickerTexts);
  const { unavailable } = useMessages(CalendarTexts);
  const { tag } = useLocale();
  const moment = useMoment();
  const preview = use(PreviewContext);
  const narrowWindow = useNarrowWindow();
  const calendar = useRef<HTMLDivElement>(null);
  const narrow = useNarrowBox(calendar, '--ds-date-range-picker-narrow');
  // Yazısını büyüten kişiye tek ay kalır, hazır aralıkların uzun adları da sütuna sığmaz.
  const large = useSyncExternalStore(watchSize, hasLargeText, () => false);
  const months = useAtLeast(presets.length > 0 ? 'xl' : 'lg') && !large ? 2 : 1;
  const inRow = narrowWindow || large;
  const [waits, setWaits] = useState(false);
  const [looked, look] = useState<DayString>();
  const asks = looked !== undefined && isUnavailable?.(looked);
  // Odak seçili güne geçer: ok tuşları hemen çalışır.
  useEffect(() => {
    if (!preview) calendar.current?.querySelector<HTMLElement>('.ds-calendar__day[tabindex="0"]')?.focus({ preventScroll: true });
  }, [preview]);
  const chips = presets.map((preset) => (
    <Chip key={preset.label} size="sm" disabled={preset.disabled} selected={value !== null && join(preset.value) === join(value)} onChange={() => onChoose(preset.value)}>
      {preset.label}
    </Chip>
  ));
  return (
    <div className="ds-date-range-picker__body" data-months={months} data-presets={chips.length === 0 ? undefined : inRow ? 'row' : 'column'}>
      {chips.length > 0 &&
        (inRow ? (
          <ScrollArea label={messages.presets} orientation="horizontal">
            <div className="ds-date-range-picker__presets">{chips}</div>
          </ScrollArea>
        ) : (
          <div role="group" aria-label={messages.presets} className="ds-date-range-picker__presets">
            {chips}
          </div>
        ))}
      <I18nProvider locale={tag}>
        <RangeCalendar
          ref={calendar}
          aria-label={label}
          className="ds-date-range-picker__calendar"
          // React Aria kapalı günün odak olayını yutar; klavyeyle gelişi `onFocusChange`, dokunuşu burası duyar.
          onClick={({ target }) => {
            const day = target instanceof Element && target.closest<HTMLElement>('[data-unavailable]')?.dataset.day;
            if (day) look(day);
          }}
          onFocusChange={(date) => look(date.toString())}
          firstDayOfWeek="mon"
          visibleDuration={{ months }}
          pageBehavior="single"
          // Takvimin dışına basınca yarım seçim tamamlanmaz, bırakılır.
          commitBehavior="reset"
          allowsNonContiguousRanges
          value={value && { start: parseDate(value.start), end: parseDate(value.end) }}
          minValue={min ? parseDate(min) : undefined}
          maxValue={max ? parseDate(max) : undefined}
          isDateUnavailable={(date) => isUnavailable?.(date.toString()) ?? false}
          onChange={({ start, end }) => {
            moment('select');
            onChoose({ start: start.toString(), end: end.toString() }, true);
          }}
        >
          <Months count={months} narrow={narrow} onWaits={setWaits} />
        </RangeCalendar>
      </I18nProvider>
      <PanelFoot onClear={value !== null && (() => onChoose(null, true))} clear={messages.clear} onDone={narrowWindow && !preview && onDone}>
        <span className="ds-panel-foot__words" data-icon={asks || undefined} aria-live="polite">
          {asks && <Icon icon={InfoIcon} tone="info" />}
          {asks ? unavailable : waits ? messages.pickEnd : value ? messages.days(rangeLength(value)) : messages.pickStart}
        </span>
      </PanelFoot>
    </div>
  );
}

interface MonthsProps {
  count: number;
  /** Yedi gün yan yana sığmıyor: günler sığdığı kadar dizilir, haftanın günü sayının altında yazar. */
  narrow: boolean;
  /** İlk gün seçildi, ikincisi bekleniyor mu? */
  onWaits: (waits: boolean) => void;
}

/** Yan yana aylar. Klavye, ön izleme ve okuyucu React Aria'dan, görünüş Calendar'dan gelir. */
function Months({ count, narrow, onWaits }: MonthsProps) {
  const state = use(RangeCalendarStateContext)!;
  const { previousMonth, nextMonth } = useMessages(CalendarTexts);
  const { locale } = useLocale();
  const waits = state.anchorDate !== null;
  useLayoutEffect(() => onWaits(waits), [waits, onWaits]);
  const from = state.visibleRange.start;
  const first = from.toString();
  const [seen, setSeen] = useState<{ first: string; way?: 'before' | 'after' }>({ first });
  if (seen.first !== first) setSeen({ first, way: first < seen.first ? 'before' : 'after' });
  const weekdays = weekdayNames(locale, 'short');
  const now = today();
  return Array.from({ length: count }, (_, index) => (
    <div key={index} className="ds-calendar" data-size="md" data-narrow={narrow || undefined}>
      <div className="ds-calendar__month">
        <div className="ds-calendar__head ds-date-range-picker__head">
          {index === 0 && <IconButton icon={ChevronLeftIcon} label={previousMonth} size="md" disabled={state.isPreviousVisibleRangeInvalid()} onPress={() => state.focusPreviousPage()} />}
          <div className="ds-calendar__title">
            <Heading level={3} size="card" align="center">
              {formatDay(from.add({ months: index }).toString(), locale, 'month')}
            </Heading>
          </div>
          {index === count - 1 && <IconButton icon={ChevronRightIcon} label={nextMonth} size="md" disabled={state.isNextVisibleRangeInvalid()} onPress={() => state.focusNextPage()} />}
        </div>
        <div className="ds-calendar__weeks">
          {/* Ay değişince ızgara yeniden doğar ve geldiği yandan kayar. */}
          <CalendarGrid key={first} offset={{ months: index }} weekdayStyle="short" className="ds-calendar__grid" data-way={seen.way}>
            <CalendarGridHeader>{(weekday) => <CalendarHeaderCell className="ds-calendar__weekday"><span>{weekday}</span></CalendarHeaderCell>}</CalendarGridHeader>
            <CalendarGridBody className={narrow ? 'ds-calendar__parts' : undefined}>
              {(date) => {
                const day = date.toString();
                const { end, ...band } = shape(date, state.highlightedRange, state.anchorDate);
                return (
                  <CalendarCell date={date} data-day={day} data-end={end || undefined} className="ds-calendar__day ds-press">
                    {({ isOutsideMonth }) =>
                      !isOutsideMonth && (
                        <>
                          {band.from && <span className="ds-date-range-picker__band" data-from={band.from} data-to={band.to} />}
                          <span className="ds-state" data-visible={end || undefined} />
                          {day === now && <span className="ds-calendar__today" />}
                          {date.day}
                          {narrow && <span className="ds-calendar__name" data-word={weekdays[weekdayIndex(day)]} />}
                        </>
                      )
                    }
                  </CalendarCell>
                );
              }}
            </CalendarGridBody>
          </CalendarGrid>
        </div>
      </div>
    </div>
  ));
}

type Edge = 'half' | 'round' | 'open';

/**
 * Günün aralıktaki görünüşü. `end`: seçilmiş uç, dolu yastık. `from` ve `to`: günler arasındaki şeridin iki yanı.
 * Şerit seçilmiş ucun ortasından başlar; haftanın, ayın ve ön izlemenin kenarında yuvarlanır.
 */
function shape(date: CalendarDate, range: { start: CalendarDate; end: CalendarDate } | null, anchor: CalendarDate | null): { end: boolean; from?: Edge; to?: Edge } {
  const place = range && placeInRange(date.toString(), { start: range.start.toString(), end: range.end.toString() });
  if (!place) return { end: false };
  const end = place !== 'inside' && (!anchor || date.compare(anchor) === 0);
  if (place === 'only') return { end };
  const weekday = weekdayIndex(date.toString());
  const edge = (isEnd: boolean, isLast: boolean): Edge => (isEnd ? (end ? 'half' : 'round') : isLast ? 'round' : 'open');
  return { end, from: edge(place === 'start', weekday === 0 || date.day === 1), to: edge(place === 'end', weekday === 6 || date.day === date.calendar.getDaysInMonth(date)) };
}
