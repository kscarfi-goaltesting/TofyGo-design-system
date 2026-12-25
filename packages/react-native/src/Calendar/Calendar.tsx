import { useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { CalendarTexts, commonTexts, formatDay, monthWeeks, useCalendarView, useLocale, useMessages, weekdayIndex, weekdayNames, type CalendarPart, type CalendarProps as CoreCalendarProps, type CalendarSize, type DayString } from '@ds/core';
import { ChevronLeftIcon, ChevronRightIcon, InfoIcon } from '@ds/icons';
import type { TypeStyle } from '@ds/tokens/native';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { SegmentedControl } from '../SegmentedControl/SegmentedControl.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { announce, useLiveRegion } from '../internal/announce.ts';
import { useUpTo } from '../internal/container.tsx';
import { LineBox } from '../internal/line-box.tsx';
import { animate, fade, transition, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox, pressedState } from '../internal/press.tsx';
import { fromTokens } from '../internal/styles.ts';
import { textScale } from '../internal/text-scale.ts';
import { fitType, useWholeWords } from '../internal/whole-words.ts';

export interface CalendarProps extends CoreCalendarProps, NativeProps {}

type CalendarView = ReturnType<typeof useCalendarView>;

const from = (x: number): Keyframes => ({ from: { transform: [{ translateX: x }] }, to: { transform: [{ translateX: 0 }] } });
/** Yeni ay geldiği yandan kayar. */
const slides = fromTokens((t) => ({ before: from(-t.calendar.slide), after: from(t.calendar.slide) }));
/** Dar biçimde yıl üç, ay iki sütundur: uzun ay adı kutusuna sığar. */
const choiceColumns = { year: 3, month: 2 };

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
  const part = narrow ? view.part : 'day';
  const turn = (by: -1 | 1) => view.step(by);
  // Dar biçimde kaba sığdığı kadar sütun: web'deki `auto-fill` ile aynı.
  const columns = part !== 'day' ? choiceColumns[part] : narrow ? Math.max(1, Math.floor((width + token.gap) / (token.day[size] + token.gap))) : 7;
  const [year, month] = view.cursor.split('-').map(Number) as [number, number];
  const weeks = monthWeeks(year, month).map((week) => week.map((each) => (each.inMonth ? each.day : undefined)));
  const weekdays = weekdayNames(locale, 'short');
  const gap = narrow ? token.gap : 0;
  // Gün adı kısaltılmaz: büyük yazıda en geniş ad kutusuna sığana kadar yedisi birlikte küçülür.
  const { fontScale } = useWindowDimensions();
  const cell = (width + (narrow ? 0 : short) - gap * (columns - 1)) / columns;
  // Dar kapta `lg` kutusunun eni `md` kadar iner. Boyu da onunla iner: yastık uzamaz, bütün boylarda aynı biçimdedir.
  const height = narrow ? token.day[size] : Math.max(token.day.md, Math.min(token.day[size], cell));
  const name = fitType(token.weekday, fontScale, cell / (token.weekdayWidth * token.weekday.fontSize * textScale(token.weekday.fontSize, fontScale)));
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
            <Heading level={3} size="card" align="center">
              {view.title}
            </Heading>
          </View>
          <IconButton icon={ChevronRightIcon} label={part === 'day' ? messages.nextMonth : common.next} size="md" disabled={!view.canNext} onPress={() => turn(1)} />
        </View>
        <Animated.View key={`${part}-${view.title}`} style={[{ gap }, view.way && animate([slides(t)[view.way], t.motion.open], [fade, t.motion.fade])]}>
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
          {part === 'day'
            ? rows.map((row, index) => (
                <View key={index} style={[styles.row, { gap }]}>
                  {row.map((day, column) => (day === undefined ? <View key={column} style={[styles.cell, { borderWidth: token.inset, borderColor: 'transparent' }]} /> : <Day key={day} day={day} size={size} height={height} view={view} weekday={narrow ? weekdays[weekdayIndex(day)] : undefined} name={name} />))}
                </View>
              ))
            : rowsOf(view.choices, columns).map((row, index) => (
                <View key={index} style={[styles.row, { gap: token.gap }]}>
                  {row.map(
                    (each) =>
                      each && (
                        <Face
                          key={each.key}
                          size={size}
                          height={height}
                          name={each.name}
                          selected={each.selected}
                          closed={!each.open}
                          onPress={() => {
                            each.go();
                            view.setPart(part === 'year' ? 'month' : 'day');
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

/** Ayın ya da yılın adı. Uzun ad ("September") büyük yazıda bölünmez, kutusuna sığana kadar küçülür. */
function PartName({ type: given, color, children }: { type: TypeStyle; color: string; children: string }) {
  const { type, onTextLayout } = useWholeWords(children, given);
  return (
    <Text onTextLayout={onTextLayout} style={[type, styles.center, { color }]}>
      {children}
    </Text>
  );
}

function Day({ day, size, height, view, weekday, name }: { day: DayString; size: CalendarSize; height: number; view: CalendarView; weekday: string | undefined; name: TypeStyle }) {
  const common = useMessages(commonTexts);
  const messages = useMessages(CalendarTexts);
  const { locale } = useLocale();
  const { calendar: token } = useTokens();
  const { inRange, unavailable, selected, today } = view.stateOf(day);
  const ink = selected ? token.text.selected : inRange && !unavailable ? token.text.default : token.text.disabled;
  const type = selected ? token.strong[size] : token.type[size];
  const below = { ...name, lineHeight: name.fontSize };
  const face = (
    <Face
      size={size}
      height={height}
      name={[formatDay(day, locale, 'full'), today && common.today].filter(Boolean).join(', ')}
      hint={unavailable ? messages.unavailable : undefined}
      selected={selected}
      today={today && (weekday ? 'corner' : 'below')}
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
  size: CalendarSize;
  /** Kutunun en az boyu. */
  height: number;
  name: string;
  hint?: string | undefined;
  selected: boolean;
  /** Bugün: çerçeve ve bir nokta. Nokta sayının altındadır, altta günün adı varsa köşede. */
  today?: 'below' | 'corner' | false | undefined;
  /** Sınırın dışında: basılmaz. */
  closed: boolean;
  /** Basılınca nedeni yazılır, seçilmez. */
  unavailable?: boolean | undefined;
  onPress: () => void;
  children: React.ReactNode;
}

/** Yastık kutu: gün, ay ya da yıl. */
function Face({ size, height, name, hint, selected, today, closed, unavailable, onPress, children }: FaceProps) {
  const t = useTokens();
  const { calendar: token } = t;
  const radius = token.radius[size];
  const { inset } = token;
  return (
    <PressBox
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
      style={[styles.cell, styles.face, { minHeight: height, borderWidth: inset, borderColor: 'transparent' }]}
    >
      <Animated.View style={[styles.ground, { borderRadius: radius, backgroundColor: token.selected, opacity: selected ? 1 : t.opacity.hidden }, transition(t.motion.state, 'opacity')]} />
      {today && (
        <View style={[styles.ground, { borderWidth: t.lineWidth.control, borderRadius: radius, borderColor: selected ? 'transparent' : token.today }]}>
          <View style={[styles.dot, { width: token.dot, height: token.dot, borderRadius: t.radius.full, backgroundColor: selected ? token.text.selected : token.today }, today === 'corner' ? { top: token.gap, right: token.dotGap } : { bottom: token.dotGap, alignSelf: 'center' }]} />
        </View>
      )}
      {children}
    </PressBox>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  cell: { flex: 1, minWidth: 0 },
  center: { textAlign: 'center' },
  shrink: { flexShrink: 1 },
  face: { alignItems: 'center', justifyContent: 'center' },
  ground: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
  dot: { position: 'absolute' },
  struck: { textDecorationLine: 'line-through' },
});
