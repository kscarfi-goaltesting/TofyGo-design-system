import { useLayoutEffect, useRef, type Ref, type RefObject } from 'react';
import { parseDate } from '@internationalized/date';
import { Calendar as AriaCalendar, CalendarCell, CalendarGrid, CalendarGridBody, CalendarGridHeader, CalendarHeaderCell } from 'react-aria-components/Calendar';
import { I18nProvider } from 'react-aria-components/I18nProvider';
import { CalendarTexts, commonTexts, formatDay, monthNames, monthWeeks, useCalendarView, useLocale, useMessages, weekdayIndex, weekdayNames, useMoment, type CalendarPart, type CalendarProps as CoreCalendarProps, type DayString } from '@ds/core';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, InfoIcon } from '@ds/icons';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { SegmentedControl } from '../SegmentedControl/SegmentedControl.tsx';
import { cx } from '../internal/cx.ts';
import { useNarrowBox, weekWidth } from '../internal/narrow.ts';
import { usePress } from '../internal/press.ts';
import { useMergedRef } from '../internal/refs.ts';
import { useRoving } from '../internal/roving.ts';
import type { WebProps } from '../internal/web-props.ts';
import { Whole } from '../internal/whole.tsx';

export interface CalendarProps extends CoreCalendarProps, WebProps<HTMLDivElement> {}

type View = ReturnType<typeof useCalendarView>;

interface GridProps {
  /** Takvimin kökü. */
  root: RefObject<HTMLElement | null>;
  /** Doğan ızgara odağı alsın mı? */
  refocus: RefObject<boolean>;
  view: View;
  /** Yedi gün yan yana sığmıyor. */
  narrow: boolean;
}

export function Calendar({ label, value, defaultValue, onChange, min, max, isUnavailable, size = 'md', testID, className, id, ref }: CalendarProps) {
  const messages = useMessages(CalendarTexts);
  const common = useMessages(commonTexts);
  const { locale, tag } = useLocale();
  const root = useRef<HTMLDivElement>(null);
  /** Odaktaki kutu kaybolacak: ay ya da yıl seçildi, ya da kap değişince biçim değişti. Odak yeni ızgaraya geçer. */
  const refocus = useRef(false);
  const narrow = useNarrowBox(root, weekWidth);
  const view = useCalendarView({ value, defaultValue, onChange, min, max, isUnavailable }, locale);
  const { part } = view;
  useLayoutEffect(() => {
    if (refocus.current) root.current?.querySelector<HTMLElement>('.ds-calendar__day[tabindex="0"]')?.focus({ preventScroll: true });
    refocus.current = false;
  }, [narrow, part]);
  const { previousMonth, nextMonth } = messages;
  const { previous, next } = common;
  const about = view.asksUnavailable ? messages.unavailable : narrow && view.picked ? formatDay(view.picked, locale, 'full') : '';
  return (
    <div ref={useMergedRef(root, ref)} id={id} role="group" aria-label={label} className={cx('ds-calendar', className)} data-size={size} data-narrow={narrow || undefined} data-testid={testID}>
      {narrow && (
        <SegmentedControl
          label={label}
          hideLabel
          fullWidth
          value={view.part}
          onChange={(next) => view.setPart(next as CalendarPart)}
          options={(['day', 'month', 'year'] as const).map((each) => ({ value: each, label: messages[each] }))}
        />
      )}
      <div className="ds-calendar__month">
        <div className="ds-calendar__head">
          <IconButton icon={ChevronLeftIcon} label={part === 'day' ? previousMonth : previous} size="md" disabled={!view.canPrevious} onPress={() => view.step(-1)} />
          <div className="ds-calendar__title" aria-live="polite">
            {narrow ? (
              <Heading level={3} size="card" align="center">
                {view.title}
              </Heading>
            ) : (
              <h3 className="ds-hidden">{view.title}</h3>
            )}
          </div>
          {!narrow && <Switches view={view} />}
          <IconButton icon={ChevronRightIcon} label={part === 'day' ? nextMonth : next} size="md" disabled={!view.canNext} onPress={() => view.step(1)} />
        </div>
        {narrow || part !== 'day' ? (
          <Parts key={part} root={root} view={view} refocus={refocus} narrow={narrow} />
        ) : (
          <I18nProvider locale={tag}>
            <Month root={root} refocus={refocus} view={view} label={label} min={min} max={max} isUnavailable={isUnavailable} />
          </I18nProvider>
        )}
      </div>
      <p className="ds-calendar__about" aria-live="polite">
        {view.asksUnavailable && <Icon icon={InfoIcon} tone="info" />}
        {about}
      </p>
    </div>
  );
}

/** Geniş biçimde ayın ve yılın adı iki butondur: basınca günlerin yerinde aylar ya da yıllar açılır. */
function Switches({ view }: Pick<GridProps, 'view'>) {
  const messages = useMessages(CalendarTexts);
  const { locale } = useLocale();
  const [year, month] = view.cursor.split('-').map(Number) as [number, number];
  return (
    <div className="ds-calendar__switches">
      <Switch name={messages.month} label={monthNames(locale)[month - 1]!} open={view.part === 'month'} onPress={() => view.setPart(view.part === 'month' ? 'day' : 'month')} />
      <Switch name={messages.year} label={String(year)} open={view.part === 'year'} onPress={() => view.setPart(view.part === 'year' ? 'day' : 'year')} />
    </div>
  );
}

function Switch({ name, label, open, onPress }: { name: string; label: string; open: boolean; onPress: () => void }) {
  const { props } = usePress<HTMLButtonElement>({ onPress });
  return (
    <button {...props} type="button" className="ds-calendar__switch ds-press" aria-label={`${name}: ${label}`} aria-expanded={open}>
      <Whole>{label}</Whole>
      <span className="ds-calendar__switch-arrow">
        <Icon icon={ChevronDownIcon} tone="soft" size="sm" />
      </span>
    </button>
  );
}

/** Izgara sökülürken odak bir günündeyse bunu yazar: açılan panelde odak kaybolan güne değil yenisine geçer. */
function useHandover(root: RefObject<HTMLElement | null>, refocus: RefObject<boolean>) {
  useLayoutEffect(
    () => () => {
      const at = document.activeElement;
      if (at?.matches('.ds-calendar__day') && root.current?.contains(at)) refocus.current = true;
    },
    [root, refocus],
  );
}

/** Günün yüzü: sayı, bugünse çerçeve ve nokta, seçiliyse ana renk zemin. Hafta satırı yoksa günün adı altında yazar. */
function DayFace({ day, view, weekday }: { day: DayString; view: View; weekday?: string | undefined }) {
  const { selected, today } = view.stateOf(day);
  return (
    <>
      <span className="ds-state" data-visible={selected || undefined} />
      {today && <span className="ds-calendar__today" />}
      <span className="ds-calendar__number">{Number(day.slice(8))}</span>
      {/* Butonun adında zaten vardır; yazı CSS'ten gelir, iki kez okunmaz. */}
      {weekday && <span className="ds-calendar__name" data-word={weekday} />}
    </>
  );
}

/** Geniş biçim: haftanın günleriyle ay ızgarası. Klavye, odak ve okuyucu React Aria'dan gelir. */
function Month({ root, refocus, view, label, min, max, isUnavailable }: Omit<GridProps, 'narrow'> & { label: string } & Pick<CoreCalendarProps, 'min' | 'max' | 'isUnavailable'>) {
  useHandover(root, refocus);
  const moment = useMoment();
  return (
    <AriaCalendar
      aria-label={label}
      className="ds-calendar__weeks"
      // React Aria kapalı günün odak olayını yutar; klavyeyle gelişi `onFocusChange`, dokunuşu burası duyar.
      onClick={({ target }) => {
        const day = target instanceof Element && target.closest<HTMLElement>('[data-unavailable]')?.dataset.day;
        if (day) view.look(day);
      }}
      firstDayOfWeek="mon"
      value={view.picked ? parseDate(view.picked) : null}
      minValue={min ? parseDate(min) : undefined}
      maxValue={max ? parseDate(max) : undefined}
      isDateUnavailable={(date) => isUnavailable?.(date.toString()) ?? false}
      focusedValue={parseDate(view.cursor)}
      onFocusChange={(date) => view.look(date.toString())}
      onChange={(date) => {
        moment('select');
        view.pick(date.toString());
      }}
    >
      {/* Ay değişince ızgara yeniden doğar ve geldiği yandan kayar. */}
      <CalendarGrid key={view.cursor.slice(0, 7)} weekdayStyle="short" className="ds-calendar__grid" data-way={view.way}>
        <CalendarGridHeader>{(weekday) => <CalendarHeaderCell className="ds-calendar__weekday"><span>{weekday}</span></CalendarHeaderCell>}</CalendarGridHeader>
        <CalendarGridBody>
          {(date) => {
            const day = date.toString();
            return (
              <CalendarCell date={date} data-day={day} className="ds-calendar__day ds-press">
                {({ isOutsideMonth }) => !isOutsideMonth && <DayFace day={day} view={view} />}
              </CalendarCell>
            );
          }}
        </CalendarGridBody>
      </CalendarGrid>
    </AriaCalendar>
  );
}

/** Gün, ay ya da yıl kutuları. Dar biçimde yıldan sonra ay, aydan sonra gün gelir; geniş biçimde seçim hemen güne döner. */
function Parts({ root, refocus, view, narrow }: GridProps) {
  useHandover(root, refocus);
  const messages = useMessages(commonTexts);
  const { locale } = useLocale();
  const grid = useRef<HTMLDivElement>(null);
  const { part, cursor } = view;
  const [year, month] = cursor.split('-').map(Number) as [number, number];
  const weekdays = weekdayNames(locale, 'short');
  const days = part === 'day' ? monthWeeks(year, month).flatMap((week) => week.filter((each) => each.inMonth).map((each) => view.stateOf(each.day))) : [];
  const items =
    part === 'day'
      ? days.map((each) => ({
          key: each.day,
          name: [formatDay(each.day, locale, 'full'), each.today && messages.today].filter(Boolean).join(', '),
          open: each.inRange,
          unavailable: each.unavailable,
          selected: each.selected,
          onPress: () => view.pick(each.day),
          onFocus: () => view.look(each.day),
          face: <DayFace day={each.day} view={view} weekday={weekdays[weekdayIndex(each.day)]} />,
        }))
      : view.choices.map((each) => ({
          key: each.key,
          name: each.name,
          open: each.open,
          unavailable: false,
          selected: each.selected,
          onPress: () => {
            refocus.current = true;
            each.go();
            view.setPart(part === 'year' && narrow ? 'month' : 'day');
          },
          onFocus: undefined,
          face: (
            <>
              <span className="ds-state" data-visible={each.selected || undefined} />
              <Whole>{each.label}</Whole>
            </>
          ),
        }));
  const at = part === 'day' ? Number(cursor.slice(8)) - 1 : items.findIndex((each) => each.selected);
  const roving = useRoving({ count: items.length, isDisabled: (index) => !items[index]!.open, at });
  useLayoutEffect(() => {
    if (refocus.current) grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
    refocus.current = false;
  }, [refocus]);
  return (
    <div key={view.title} ref={grid} role="group" aria-label={view.title} className="ds-calendar__parts" data-part={part} data-wide={!narrow || undefined} data-way={view.way} onKeyDown={roving.onKeyDown}>
      {items.map(({ key, face, onFocus, ...each }, index) => {
        const { onFocus: hold, ...stop } = roving.item(index);
        return (
          <Part
            key={key}
            {...each}
            {...stop}
            onFocus={() => {
              hold();
              onFocus?.();
            }}
          >
            {face}
          </Part>
        );
      })}
    </div>
  );
}

interface PartProps {
  name: string;
  open: boolean;
  unavailable: boolean;
  selected: boolean;
  onPress: () => void;
  onFocus: () => void;
  tabIndex: number;
  ref: Ref<HTMLButtonElement>;
  children: React.ReactNode;
}

function Part({ name, open, unavailable, selected, onPress, onFocus, tabIndex, ref, children }: PartProps) {
  const inactive = !open || unavailable;
  const { props } = usePress<HTMLButtonElement>({ onPress, inactive, moment: 'select', ref });
  return (
    <button
      {...props}
      type="button"
      className="ds-calendar__day ds-press"
      aria-label={name}
      aria-pressed={selected}
      aria-disabled={inactive || undefined}
      data-disabled={!open || undefined}
      data-unavailable={unavailable || undefined}
      data-selected={selected || undefined}
      tabIndex={tabIndex}
      onFocus={onFocus}
    >
      {children}
    </button>
  );
}
