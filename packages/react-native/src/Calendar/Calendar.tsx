import { use, useState, type Ref } from 'react';
import { StyleSheet, Text, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { CalendarTexts, commonTexts, formatDay, monthNames, monthWeeks, useCalendarView, useLocale, useMessages, weekdayIndex, weekdayNames, type CalendarPart, type CalendarProps as CoreCalendarProps, type DayString } from '@ds/core';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, InfoIcon } from '@ds/icons';
import type { TypeStyle } from '@ds/tokens/native';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { SegmentedControl } from '../SegmentedControl/SegmentedControl.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { announce, useLiveRegion } from '../internal/announce.ts';
import { FirstDayContext, TodayMark, useDayLook, type DayLook } from '../internal/calendar-day.tsx';
import { useUpTo } from '../internal/container.tsx';
import { LineBox } from '../internal/line-box.tsx';
import { animate, fade, transition, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox, pressedState } from '../internal/press.tsx';
import { fromTokens } from '../internal/styles.ts';
import { useWholeWords } from '../internal/whole-words.ts';

export interface CalendarProps extends CoreCalendarProps, NativeProps {}

type CalendarView = ReturnType<typeof useCalendarView>;

const from = (x: number): Keyframes => ({ from: { transform: [{ translateX: x }] }, to: { transform: [{ translateX: 0 }] } });
/** Yeni ay geldiği yandan kayar. */
const slides = fromTokens((t) => ({ before: from(-t.calendar.slide), after: from(t.calendar.slide) }));
/** Dar biçimde ay iki sütundur: uzun ay adı kutusuna sığar. */
const choiceColumns = { year: 3, month: 2 };
/** Geniş biçimde ayların ve yılların dört satırı bu kadar günün boyuna yayılır: günlerin yerinde açılır, sayfa zıplamaz. */
const choiceDays = 6;

const rowsOf = <T,>(items: readonly T[], columns: number): (T | undefined)[][] =>
  Array.from({ length: Math.ceil(items.length / columns) }, (_, row) => Array.from({ length: columns }, (_, column) => items[row * columns + column]));

export function Calendar({ label, value, defaultValue, onChange, min, max, isUnavailable, size = 'md', testID, style, ref }: CalendarProps) {
  const messages = useMessages(CalendarTexts);
  const common = useMessages(commonTexts);
  const { locale } = useLocale();
  const t = useTokens();
  const { calendar: token } = t;
  // Ölçülene kadar kap geniş sayılır.
  const [width, setWidth] = useState(Infinity);
  const view = useCalendarView({ value, defaultValue, onChange, min, max, isUnavailable }, locale);
  const titleRegion = useLiveRegion(view.title);
  const upTo = useUpTo(7 * token.day[size]);
  // Gün kutusu 48 px, içindeki sayı 20 px'tir: kutular kabın iç boşluğuna taşınca sayılar yazıyla aynı hizada başlar ve yedi gün telefona sığar.
  const short = Math.max(0, 7 * token.day.md - width);
  const narrow = short > 2 * token.overhang;
  const { part } = view;
  const turn = (by: -1 | 1) => view.step(by);
  // Dar biçimde kaba sığdığı kadar sütun: web'deki `auto-fill` ile aynı.
  const columns = part !== 'day' ? (narrow ? choiceColumns[part] : 3) : narrow ? Math.max(1, Math.floor((width + token.gap) / (token.day[size] + token.gap))) : 7;
  const [year, month] = view.cursor.split('-').map(Number) as [number, number];
  const weeks = monthWeeks(year, month).map((week) => week.map((each) => (each.inMonth ? each.day : undefined)));
  const weekdays = weekdayNames(locale, 'short');
  const gap = narrow ? token.gap : 0;
  const look = useDayLook(size, (width + (narrow ? 0 : short) - gap * (columns - 1)) / columns, narrow);
  const rows = narrow ? rowsOf(weeks.flat().filter((day) => day !== undefined), columns) : weeks;
  return (
    <View
      ref={ref}
      testID={testID}
      role="group"
      aria-label={label}
      onLayout={(event) => setWidth(Math.round(event.nativeEvent.layout.width))}
      style={[upTo, { gap: token.sectionGap }, style]}
    >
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
      <View style={{ gap: token.gap, marginHorizontal: narrow ? 0 : -short / 2 }}>
        {/* Dar kapta aralığı butonların kendi payı verir: geniş yazıda uzun ay adı bölünmez. */}
        <View style={[styles.row, { gap: narrow ? 0 : token.gap }]}>
          <IconButton icon={ChevronLeftIcon} label={part === 'day' ? messages.previousMonth : common.previous} size="md" disabled={!view.canPrevious} onPress={() => turn(-1)} />
          <View style={styles.cell} {...titleRegion}>
            {narrow ? (
              <Heading level={3} size="card" align="center">
                {view.title}
              </Heading>
            ) : (
              // Ayın ve yılın adı iki butondur: basınca günlerin yerinde aylar ya da yıllar açılır.
              <View style={[styles.row, styles.switches, { gap: token.gap }]}>
                <Switch name={messages.month} label={monthNames(locale)[month - 1]!} open={part === 'month'} onPress={() => view.setPart(part === 'month' ? 'day' : 'month')} />
                <Switch name={messages.year} label={String(year)} open={part === 'year'} onPress={() => view.setPart(part === 'year' ? 'day' : 'year')} />
              </View>
            )}
          </View>
          <IconButton icon={ChevronRightIcon} label={part === 'day' ? messages.nextMonth : common.next} size="md" disabled={!view.canNext} onPress={() => turn(1)} />
        </View>
        <Animated.View key={`${part}-${view.title}`} style={[{ gap: part === 'day' ? gap : token.gap }, !narrow && part !== 'day' && { minHeight: choiceDays * token.day.md }, view.way && animate([slides(t)[view.way], t.motion.open], [fade, t.motion.fade])]}>
          {!narrow && part === 'day' && (
            // Her günün adında haftanın günü de okunur.
            <View style={styles.row} aria-hidden>
              {weekdays.map((each) => (
                <Text key={each} numberOfLines={1} style={[look.name, styles.cell, styles.center, { paddingBottom: token.gap, color: token.text.soft }]}>
                  {each}
                </Text>
              ))}
            </View>
          )}
          {part === 'day'
            ? rows.map((row, index) => (
                <View key={index} style={[styles.row, { gap }]}>
                  {row.map((day, column) => (day === undefined ? <View key={column} style={[styles.cell, { borderWidth: token.inset, borderColor: 'transparent' }]} /> : <Day key={day} day={day} view={view} weekday={narrow ? weekdays[weekdayIndex(day)] : undefined} look={look} />))}
                </View>
              ))
            : rowsOf(view.choices, columns).map((row, index) => (
                <View key={index} style={[styles.row, !narrow && styles.stretch, { gap: token.gap }]}>
                  {row.map(
                    (each) =>
                      each && (
                        <Face
                          key={each.key}
                          look={look}
                          name={each.name}
                          selected={each.selected}
                          closed={!each.open}
                          onPress={() => {
                            each.go();
                            view.setPart(part === 'year' && narrow ? 'month' : 'day');
                          }}
                        >
                          <PartName type={each.selected ? token.partStrong : token.part} color={each.open ? (each.selected ? token.text.selected : token.text.default) : token.text.disabled}>
                            {each.label}
                          </PartName>
                        </Face>
                      ),
                  )}
                </View>
              ))}
        </Animated.View>
      </View>
      {(view.asksUnavailable || (narrow && view.picked)) && (
        <View style={[styles.row, { gap: token.gap }]}>
          {view.asksUnavailable && <Icon icon={InfoIcon} tone="info" />}
          <Text style={[t.type.helper, styles.shrink, { color: token.text.default }]}>{view.asksUnavailable ? messages.unavailable : formatDay(view.picked!, locale, 'full')}</Text>
        </View>
      )}
    </View>
  );
}

/** Ayı ya da yılı açan buton: "December", "2026". */
function Switch({ name, label, open, onPress }: { name: string; label: string; open: boolean; onPress: () => void }) {
  const t = useTokens();
  const token = t.calendar.switch;
  const { type, lines } = useWholeWords(label, token.type);
  return (
    <PressBox
      aria-label={`${name}: ${label}`}
      aria-expanded={open}
      onPress={onPress}
      pressedFill={t.calendar.pressed}
      radius={token.radius}
      touch={{ height: token.height }}
      style={[styles.row, styles.shrink, { gap: token.gap, minHeight: token.height, paddingHorizontal: token.padding, backgroundColor: open ? token.open : 'transparent' }]}
    >
      <Text {...lines} style={[type, styles.shrink, { color: t.calendar.text.default }]}>
        {label}
      </Text>
      <Animated.View style={[{ transform: [{ rotate: open ? '180deg' : '0deg' }] }, transition(t.motion.toggle, 'transform')]}>
        <Icon icon={ChevronDownIcon} tone="soft" size="sm" />
      </Animated.View>
    </PressBox>
  );
}

/** Ayın ya da yılın adı. Uzun ad ("September") büyük yazıda bölünmez, kutusuna sığana kadar küçülür. */
function PartName({ type: given, color, children }: { type: TypeStyle; color: string; children: string }) {
  const { type, lines } = useWholeWords(children, given);
  return (
    <Text {...lines} style={[type, styles.center, { color }]}>
      {children}
    </Text>
  );
}

function Day({ day, view, weekday, look }: { day: DayString; view: CalendarView; weekday: string | undefined; look: DayLook }) {
  const common = useMessages(commonTexts);
  const messages = useMessages(CalendarTexts);
  const { locale } = useLocale();
  const { calendar: token } = useTokens();
  const { inRange, unavailable, selected, today } = view.stateOf(day);
  const ink = selected ? token.text.selected : inRange && !unavailable ? token.text.default : token.text.disabled;
  const type = selected ? look.strong : look.type;
  const below = { ...look.name, lineHeight: look.name.fontSize };
  const first = use(FirstDayContext);
  const face = (
    <Face
      ref={day === view.cursor ? first : undefined}
      look={look}
      padding={look.padding}
      name={[formatDay(day, locale, 'full'), today && common.today].filter(Boolean).join(', ')}
      hint={unavailable ? messages.unavailable : undefined}
      selected={selected}
      today={today}
      named={weekday !== undefined}
      closed={!inRange}
      unavailable={unavailable}
      onPress={() => {
        if (!unavailable) return view.pick(day);
        view.look(day);
        announce(messages.unavailable);
      }}
    >
      <Text style={[type, !(inRange && !unavailable) && styles.struck, { color: ink }]}>{Number(day.slice(8))}</Text>
      {weekday && <LineBox type={below} />}
    </Face>
  );
  if (!weekday) return face;
  return (
    <View style={styles.cell}>
      {face}
      {/* Tam gün adı butonun adındadır. Kısası süstür ve butonun dışında durur, okunan ad ile yazı karışmaz. İki satırın boyunu telefon ölçer: büyük yazıda üst üste binmezler. */}
      <View aria-hidden style={[styles.ground, styles.face]}>
        <LineBox type={type} />
        <Text numberOfLines={1} style={[below, { color: selected || !inRange || unavailable ? ink : token.text.soft }]}>
          {weekday}
        </Text>
      </View>
    </View>
  );
}

interface FaceProps {
  ref?: Ref<HostInstance> | undefined;
  look: DayLook;
  /** Yazının üstündeki ve altındaki boşluk. */
  padding?: number;
  name: string;
  hint?: string | undefined;
  selected: boolean;
  today?: boolean | undefined;
  /** Altta günün adı var: bugünün noktası sayının yanında durur. */
  named?: boolean | undefined;
  /** Sınırın dışında: basılmaz. */
  closed: boolean;
  /** Basılınca nedeni yazılır, seçilmez. */
  unavailable?: boolean | undefined;
  onPress: () => void;
  children: React.ReactNode;
}

/** Yastık kutu: gün, ay ya da yıl. */
function Face({ ref, look, padding = 0, name, hint, selected, today, named = false, closed, unavailable, onPress, children }: FaceProps) {
  const t = useTokens();
  const { calendar: token } = t;
  const radius = token.radius[look.size];
  const { inset } = token;
  return (
    <PressBox
      ref={ref}
      aria-label={name}
      accessibilityHint={hint}
      onPress={onPress}
      inactive={closed}
      moment={unavailable ? null : 'select'}
      pressedFill={unavailable ? 'transparent' : token.pressed}
      radius={radius + inset}
      line={inset}
      {...pressedState(selected)}
      {...(unavailable && { accessibilityState: { disabled: true, selected } })}
      // Yastık kutunun biraz içinde durur: komşu iki gün birbirine değmez.
      style={[styles.cell, styles.face, { minHeight: look.height, paddingVertical: padding, borderWidth: inset, borderColor: 'transparent' }]}
    >
      <Animated.View style={[styles.ground, { borderRadius: radius, backgroundColor: token.selected, opacity: selected ? 1 : t.opacity.hidden }, transition(t.motion.state, 'opacity')]} />
      {today && <TodayMark look={look} named={named} selected={selected} />}
      {children}
    </PressBox>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  cell: { flex: 1, minWidth: 0 },
  center: { textAlign: 'center' },
  switches: { flexWrap: 'wrap', justifyContent: 'center' },
  stretch: { flexGrow: 1, alignItems: 'stretch' },
  shrink: { flexShrink: 1 },
  face: { alignItems: 'center', justifyContent: 'center' },
  ground: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
  struck: { textDecorationLine: 'line-through' },
});
