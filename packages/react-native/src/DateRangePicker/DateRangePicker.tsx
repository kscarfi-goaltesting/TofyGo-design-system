import { use, useId, useRef, useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View, type HostInstance, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { addMonths, CalendarTexts, clampDay, commonTexts, DateRangePickerTexts, formatDay, isDayInRange, monthWeeks, pickDay, placeInRange, rangeLength, rangeWords, today, useControllableState, useLocale, useMessages, useMoment, weekdayIndex, weekdayNames, type DateRangePickerProps as CoreDateRangePickerProps, type DayRange, type DayString } from '@ds/core';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon, InfoIcon } from '@ds/icons';
import { Chip } from '../Chip/Chip.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { ScrollArea } from '../ScrollArea/ScrollArea.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { announce, moveFocus } from '../internal/announce.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import { LineBox } from '../internal/line-box.tsx';
import { animate, fade, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { OptionField } from '../internal/option-list.tsx';
import { ModalLayer, PreviewContext } from '../internal/overlay.tsx';
import { PanelFoot } from '../internal/panel-foot.tsx';
import { PressBox, pressedState } from '../internal/press.tsx';
import { useMergedRef } from '../internal/refs.ts';
import { fromTokens } from '../internal/styles.ts';
import { textScale } from '../internal/text-scale.ts';
import { fitType } from '../internal/whole-words.ts';

export interface DateRangePickerProps extends CoreDateRangePickerProps, NativeProps {}

type Way = 'before' | 'after';

/** Açık panelin durumu. Her açılışta baştan kurulur: yarım kalan seçim bir sonraki açılışa kalmaz. */
interface Look {
  /** Görünen ilk ayın ilk günü. */
  month: DayString;
  /** O ay hangi yandan geldi? */
  way?: Way | undefined;
  /** Seçilen ilk gün. İkincisi seçilince boşalır. */
  from: DayString | null;
  /** Seçilemeyen bir güne basıldı. */
  asks: boolean;
}

const firstOf = (day: DayString): DayString => `${day.slice(0, 7)}-01`;
const same = (a: DayRange | null, b: DayRange) => a?.start === b.start && a.end === b.end;

export function DateRangePicker({ value, defaultValue, onChange, min, max, isUnavailable, presets = [], size = 'md', shape, disabled: off, testID, style, ref, ...given }: DateRangePickerProps) {
  useAdultOnly('DateRangePicker');
  const t = useTokens();
  const disabled = useDisabled(off);
  const messages = useMessages(DateRangePickerTexts);
  const { unavailable } = useMessages(CalendarTexts);
  const { locale, tag } = useLocale();
  const moment = useMoment();
  const control = useRef<HostInstance>(null);
  const field = useFormProps({ ...given, onChange }, () => moveFocus(control.current));
  const [range, setRange] = useControllableState<DayRange | null>({ value, defaultValue: defaultValue ?? null, onChange: field.onChange });
  const [isOpen, setOpen] = useState(use(PreviewContext));
  const start = (): Look => ({ month: firstOf(range?.start ?? clampDay(today(), min, max)), from: null, asks: false });
  const [look, setLook] = useState(start);
  const { width, fontScale } = useWindowDimensions();
  // Yazısını büyüten kişiye tek ay kalır.
  const months = width >= t.breakpoint.lg && fontScale < 1.5 ? 2 : 1;
  const panelId = useId();
  const close = () => setOpen(false);
  const choose = (next: DayRange | null) => {
    setLook({ ...look, from: null, asks: false });
    setRange(next);
  };
  const press = (day: DayString) => {
    if (isUnavailable?.(day)) {
      setLook({ ...look, asks: true });
      announce(unavailable);
      return;
    }
    const pick = pickDay({ from: look.from, range }, day);
    if (pick.range) choose(pick.range);
    else setLook({ ...look, from: pick.from, asks: false });
    announce(pick.range ? messages.days(rangeLength(pick.range)) : messages.pickEnd);
  };
  const closed = (day: DayString) => !isDayInRange(day, min, max) || isUnavailable?.(day) === true;
  const lastWord = messages.end.charAt(0).toLocaleLowerCase(tag) + messages.end.slice(1);
  return (
    <FieldShell {...field} style={style}>
      <View style={{ width: '100%', maxWidth: t.dateRangePicker.maxWidth }}>
        <OptionField
          {...field}
          ref={useMergedRef(control, ref)}
          testID={testID}
          disabled={disabled}
          option={range ? { value: range.start, label: messages.value(...rangeWords(range, locale)) } : undefined}
          placeholder={messages.value(messages.start, lastWord)}
          icon={CalendarIcon}
          size={size}
          shape={shape}
          open={isOpen && !disabled}
          onOpen={() => {
            moment('tap');
            setLook(start());
            setOpen(true);
          }}
          controls={panelId}
        />
      </View>
      {!disabled && !field.readOnly && (
        <ModalLayer
          open={isOpen}
          onOpenChange={setOpen}
          form={months === 2 ? 'window' : 'sheet'}
          title={field.label}
          width={14 * t.calendar.day.md + t.dateRangePicker.gap + 2 * (t.overlay.padding + t.lineWidth.control)}
          actions={
            <PanelFoot onClear={range !== null && (() => choose(null))} clear={messages.clear} onDone={close}>
              <View style={[styles.row, { gap: t.space.xs }]}>
                {look.asks && <Icon icon={InfoIcon} tone="info" />}
                <Text style={[t.option.strong.sm, styles.shrink, { color: t.text.default }]}>{look.asks ? unavailable : look.from ? messages.pickEnd : range ? messages.days(rangeLength(range)) : messages.pickStart}</Text>
              </View>
            </PanelFoot>
          }
        >
          <View id={panelId} style={{ gap: t.calendar.sectionGap }}>
            {presets.length > 0 && (
              <ScrollArea label={messages.presets} orientation="horizontal">
                <View style={[styles.row, { gap: t.space.xs }]}>
                  {presets.map((preset) => (
                    <Chip
                      key={preset.label}
                      size="sm"
                      disabled={closed(preset.value.start) || closed(preset.value.end)}
                      selected={same(range, preset.value)}
                      onChange={() => {
                        choose(preset.value);
                        close();
                      }}
                    >
                      {preset.label}
                    </Chip>
                  ))}
                </View>
              </ScrollArea>
            )}
            <Months count={months} look={look} onLook={setLook} range={look.from ? { start: look.from, end: look.from } : range} onDay={press} min={min} max={max} isUnavailable={isUnavailable} />
          </View>
        </ModalLayer>
      )}
    </FieldShell>
  );
}

const from = (x: number): Keyframes => ({ from: { transform: [{ translateX: x }] }, to: { transform: [{ translateX: 0 }] } });
/** Yeni ay geldiği yandan kayar. */
const slides = fromTokens((t) => ({ before: from(-t.calendar.slide), after: from(t.calendar.slide) }));

interface MonthsProps extends Pick<CoreDateRangePickerProps, 'min' | 'max' | 'isUnavailable'> {
  count: number;
  look: Look;
  onLook: (look: Look) => void;
  /** Çizilen aralık. Yarım seçimde yalnızca ilk gün. */
  range: DayRange | null;
  onDay: (day: DayString) => void;
}

/** Yan yana aylar. Gün kutusunun ölçüleri ve renkleri Calendar'ınkilerdir. */
function Months({ count, look, onLook, range, onDay, min, max, isUnavailable }: MonthsProps) {
  const t = useTokens();
  const { calendar: token } = t;
  const messages = useMessages(CalendarTexts);
  const { locale } = useLocale();
  const { fontScale } = useWindowDimensions();
  // Ölçülene kadar kap geniş sayılır.
  const [box, setBox] = useState(Infinity);
  const width = Math.min(7 * token.day.md, (box - (count - 1) * t.dateRangePicker.gap) / count);
  // Kutular kabın iç boşluğuna taşınca yedi gün telefona sığar.
  const short = 7 * token.day.md - width;
  const narrow = width < t.dateRangePicker.narrow;
  const columns = narrow ? Math.max(1, Math.floor((width + token.gap) / (token.day.md + token.gap))) : 7;
  const gap = narrow ? token.gap : 0;
  const cell = (width + (narrow ? 0 : short) - gap * (columns - 1)) / columns;
  // Gün adı kısaltılmaz: büyük yazıda en geniş ad kutusuna sığana kadar yedisi birlikte küçülür.
  const name = fitType(token.weekday, fontScale, cell / (token.weekdayWidth * token.weekday.fontSize * textScale(token.weekday.fontSize, fontScale)));
  const weekdays = weekdayNames(locale, 'short');
  const step = (by: -1 | 1) => onLook({ ...look, month: addMonths(look.month, by), way: by < 0 ? 'before' : 'after', asks: false });
  return (
    <View onLayout={({ nativeEvent }) => setBox(Math.round(nativeEvent.layout.width))} style={[styles.months, { gap: t.dateRangePicker.gap }]}>
      {Array.from({ length: count }, (_, index) => {
        const month = addMonths(look.month, index);
        const [year, at] = month.split('-').map(Number) as [number, number];
        const weeks = monthWeeks(year, at).map((week) => week.map((each) => (each.inMonth ? each.day : undefined)));
        const days = weeks.flat().filter((day) => day !== undefined);
        const rows = narrow ? Array.from({ length: Math.ceil(days.length / columns) }, (_row, row) => Array.from({ length: columns }, (_column, column) => days[row * columns + column])) : weeks;
        const last = days.at(-1);
        return (
          <View key={index} role="group" aria-label={formatDay(month, locale, 'month')} style={{ width }}>
            <View style={{ gap: token.gap, marginHorizontal: narrow ? 0 : -short / 2 }}>
              {/* İki ayda her ok kendi yanındadır; ad yine ayının ortasında durur. */}
              <View style={[styles.row, { gap: token.gap }]}>
                {index === 0 ? <IconButton icon={ChevronLeftIcon} label={messages.previousMonth} size="md" disabled={min !== undefined && look.month <= min} onPress={() => step(-1)} /> : <View style={{ width: t.size.control.md }} />}
                <View style={styles.cell}>
                  <Heading level={3} size="card" align="center">
                    {formatDay(month, locale, 'month')}
                  </Heading>
                </View>
                {index === count - 1 ? <IconButton icon={ChevronRightIcon} label={messages.nextMonth} size="md" disabled={max !== undefined && addMonths(month, 1) > max} onPress={() => step(1)} /> : <View style={{ width: t.size.control.md }} />}
              </View>
              <Animated.View key={month} style={[{ gap }, look.way && animate([slides(t)[look.way], t.motion.open], [fade, t.motion.fade])]}>
                {!narrow && (
                  // Her günün adında haftanın günü de okunur.
                  <View style={styles.row} aria-hidden>
                    {weekdays.map((each) => (
                      <Text key={each} numberOfLines={1} style={[name, styles.cell, styles.center, { paddingBottom: token.gap, color: token.text.soft }]}>
                        {each}
                      </Text>
                    ))}
                  </View>
                )}
                {rows.map((row, at) => (
                  <View key={at} style={[styles.row, { gap }]}>
                    {row.map((day, column) =>
                      day === undefined ? (
                        <View key={column} style={styles.cell} />
                      ) : (
                        <Day
                          key={day}
                          day={day}
                          range={range}
                          // Dar kapta her günün kendi zemini vardır.
                          opens={narrow || column === 0 || day === days[0]}
                          closes={narrow || column === 6 || day === last}
                          inRange={isDayInRange(day, min, max)}
                          unavailable={isUnavailable?.(day) ?? false}
                          weekday={narrow ? weekdays[weekdayIndex(day)] : undefined}
                          name={name}
                          onPress={() => onDay(day)}
                        />
                      ),
                    )}
                  </View>
                ))}
              </Animated.View>
            </View>
          </View>
        );
      })}
    </View>
  );
}

interface DayProps {
  day: DayString;
  range: DayRange | null;
  /** Haftanın ya da ayın ilk günü: şerit burada yuvarlanır. */
  opens: boolean;
  closes: boolean;
  inRange: boolean;
  unavailable: boolean;
  /** Dar biçimde sayının altındaki ad. */
  weekday: string | undefined;
  name: ReturnType<typeof fitType>;
  onPress: () => void;
}

/** Bir gün: uçta dolu yastık, arada kesintisiz şerit. Şerit uç günün ortasından başlar ve onun altına girer. */
function Day({ day, range, opens, closes, inRange, unavailable, weekday, name, onPress }: DayProps) {
  const t = useTokens();
  const { calendar: token } = t;
  const common = useMessages(commonTexts);
  const calendar = useMessages(CalendarTexts);
  const messages = useMessages(DateRangePickerTexts);
  const { locale } = useLocale();
  const place = placeInRange(day, range);
  const isEnd = place !== null && place !== 'inside';
  const isToday = day === today();
  const closed = !inRange || unavailable;
  // Seçilemeyen gün aralığın içindeyse silinmiş görünmez, yalnızca soluktur. Şeridin üstünde de okunur.
  const ink = isEnd ? token.text.selected : !closed ? token.text.default : place ? token.text.soft : token.text.disabled;
  const type = isEnd ? token.strong.md : token.type.md;
  const radius = token.radius.md;
  const { inset } = token;
  const below = { ...name, lineHeight: name.fontSize };
  const struck = closed && place === null;
  const band: ViewStyle = {
    top: inset,
    bottom: inset,
    start: place === 'start' ? '50%' : opens ? inset : 0,
    end: place === 'end' ? '50%' : closes ? inset : 0,
    ...(opens && { borderTopStartRadius: radius, borderBottomStartRadius: radius }),
    ...(closes && { borderTopEndRadius: radius, borderBottomEndRadius: radius }),
    backgroundColor: t.dateRangePicker.band,
  };
  return (
    <View style={styles.cell}>
      {place !== null && place !== 'only' && <View style={[styles.band, band]} />}
      <PressBox
        aria-label={[formatDay(day, locale, 'full'), isToday && common.today, place === 'start' && messages.start, place === 'end' && messages.end].filter(Boolean).join(', ')}
        accessibilityHint={unavailable ? calendar.unavailable : undefined}
        onPress={onPress}
        inactive={!inRange}
        moment={unavailable ? null : 'select'}
        pressedFill={unavailable ? 'transparent' : token.pressed}
        radius={radius + inset}
        line={inset}
        {...pressedState(place !== null && !unavailable)}
        {...(unavailable && { accessibilityState: { disabled: true } })}
        // Yastık kutunun biraz içinde durur: komşu iki gün birbirine değmez.
        style={[styles.face, { minHeight: token.day.md, borderWidth: inset, borderColor: 'transparent' }]}
      >
        {isEnd && <View style={[styles.ground, { borderRadius: radius, backgroundColor: token.selected }]} />}
        {isToday && (
          <View style={[styles.ground, { borderWidth: t.lineWidth.control, borderRadius: radius, borderColor: isEnd ? 'transparent' : token.today }]}>
            <View style={[styles.dot, { width: token.dot, height: token.dot, borderRadius: t.radius.full, backgroundColor: isEnd ? token.text.selected : token.today }, weekday ? { top: token.gap, right: token.dotGap } : { bottom: token.dotGap, alignSelf: 'center' }]} />
          </View>
        )}
        <Text style={[type, struck && styles.struck, { color: ink }]}>{Number(day.slice(8))}</Text>
        {weekday && <LineBox type={below} />}
      </PressBox>
      {weekday && (
        // Tam gün adı butonun adındadır. Kısası süstür ve butonun dışında durur, okunan ad ile yazı karışmaz.
        <View aria-hidden style={[styles.ground, styles.face]}>
          <LineBox type={type} />
          <Text numberOfLines={1} style={[below, { color: isEnd || closed ? ink : token.text.soft }]}>
            {weekday}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  months: { flexDirection: 'row', justifyContent: 'center' },
  cell: { flex: 1, minWidth: 0 },
  center: { textAlign: 'center' },
  shrink: { flexShrink: 1 },
  face: { alignItems: 'center', justifyContent: 'center' },
  ground: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
  band: { position: 'absolute', pointerEvents: 'none' },
  dot: { position: 'absolute' },
  struck: { textDecorationLine: 'line-through' },
});
