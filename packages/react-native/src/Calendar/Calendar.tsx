import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { CalendarTexts, commonTexts, formatDay, monthWeeks, useCalendarView, useLocale, useMessages, weekdayNames, type CalendarPart, type CalendarProps as CoreCalendarProps, type CalendarSize, type DayString } from '@tofygo/core';
import { ChevronLeftIcon, ChevronRightIcon, InfoIcon } from '@tofygo/icons';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { SegmentedControl } from '../SegmentedControl/SegmentedControl.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { announce } from '../internal/announce.ts';
import { useRowItem } from '../internal/container.tsx';
import { animate, fade, transition, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox, pressedState } from '../internal/press.tsx';
import { fromTokens } from '../internal/styles.ts';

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
  const rowItem = useRowItem();
  const [width, setWidth] = useState<number>();
  const view = useCalendarView({ value, defaultValue, onChange, min, max, isUnavailable }, locale);
  const needed = 7 * token.day[size] + 6 * token.gap;
  const narrow = width !== undefined && width < needed;
  const part = narrow ? view.part : 'day';
  const turn = (by: -1 | 1) => view.step(by);
  // Dar biçimde kaba sığdığı kadar sütun: web'deki `auto-fill` ile aynı.
  const columns = part !== 'day' ? choiceColumns[part] : narrow ? Math.max(1, Math.floor((width + token.gap) / (token.day[size] + token.gap))) : 7;
  const [year, month] = view.cursor.split('-').map(Number) as [number, number];
  const weeks = monthWeeks(year, month).map((week) => week.map((each) => (each.inMonth ? each.day : undefined)));
  const rows = narrow ? rowsOf(weeks.flat().filter((day) => day !== undefined), columns) : weeks;
  return (
    <View
      ref={ref}
      testID={testID}
      role="group"
      aria-label={label}
      onLayout={(event) => setWidth(Math.round(event.nativeEvent.layout.width))}
      style={[{ width: '100%', maxWidth: needed, gap: token.sectionGap }, rowItem, style]}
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
      <View style={[styles.row, { gap: token.gap }]}>
        <IconButton icon={ChevronLeftIcon} label={part === 'day' ? messages.previousMonth : common.previous} size="md" disabled={!view.canPrevious} onPress={() => turn(-1)} />
        <View style={styles.cell} accessibilityLiveRegion="polite">
          <Heading level={3} size="card" align="center">
            {view.title}
          </Heading>
        </View>
        <IconButton icon={ChevronRightIcon} label={part === 'day' ? messages.nextMonth : common.next} size="md" disabled={!view.canNext} onPress={() => turn(1)} />
      </View>
      <Animated.View key={`${part}-${view.title}`} style={[{ gap: token.gap }, view.way && animate([slides(t)[view.way], t.motion.open], [fade, t.motion.fade])]}>
        {!narrow && (
          // Her günün adında haftanın günü de okunur.
          <View style={[styles.row, { gap: token.gap }]} aria-hidden>
            {weekdayNames(locale, 'short').map((name) => (
              <Text key={name} numberOfLines={1} style={[token.weekday, styles.cell, styles.center, { color: token.text.soft }]}>
                {name}
              </Text>
            ))}
          </View>
        )}
        {part === 'day'
          ? rows.map((row, index) => (
              <View key={index} style={[styles.row, { gap: token.gap }]}>
                {row.map((day, column) => (day === undefined ? <View key={column} style={[styles.cell, { borderWidth: t.lineWidth.control, borderColor: 'transparent' }]} /> : <Day key={day} day={day} size={size} view={view} />))}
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
                        name={each.name}
                        selected={each.selected}
                        closed={!each.open}
                        onPress={() => {
                          each.go();
                          view.setPart(part === 'year' ? 'month' : 'day');
                        }}
                      >
                        <Text style={[each.selected ? token.partStrong : token.part, { color: each.open ? (each.selected ? token.text.selected : token.text.default) : token.text.disabled }]}>{each.label}</Text>
                      </Face>
                    ),
                )}
              </View>
            ))}
      </Animated.View>
      {(view.asksUnavailable || (narrow && view.picked)) && (
        <View style={[styles.row, { gap: token.gap }]}>
          {view.asksUnavailable && <Icon icon={InfoIcon} tone="info" />}
          <Text style={[t.type.helper, styles.shrink, { color: token.text.default }]}>{view.asksUnavailable ? messages.unavailable : formatDay(view.picked!, locale, 'full')}</Text>
        </View>
      )}
    </View>
  );
}

function Day({ day, size, view }: { day: DayString; size: CalendarSize; view: CalendarView }) {
  const common = useMessages(commonTexts);
  const messages = useMessages(CalendarTexts);
  const { locale } = useLocale();
  const { calendar: token } = useTokens();
  const { inRange, unavailable, selected, today } = view.stateOf(day);
  const ink = selected ? token.text.selected : inRange && !unavailable ? token.text.default : token.text.disabled;
  return (
    <Face
      size={size}
      // Ad, günün kutusunda görünenle başlar: "24 Today".
      name={[today && `${Number(day.slice(8))} ${common.today}`, formatDay(day, locale, 'full')].filter(Boolean).join(', ')}
      hint={unavailable ? messages.unavailable : undefined}
      selected={selected}
      today={today}
      closed={!inRange}
      unavailable={unavailable}
      onPress={() => {
        if (!unavailable) return view.pick(day);
        view.look(day);
        announce(messages.unavailable);
      }}
    >
      <Text style={[selected ? token.strong[size] : token.type[size], !(inRange && !unavailable) && styles.struck, { color: ink }]}>{Number(day.slice(8))}</Text>
      {today && (
        <Text numberOfLines={1} style={[token.word, { lineHeight: token.word.fontSize, color: ink }]}>
          {/* Görünmeyen ara: sayı ile kelime web görünümünde bitişik okunmasın. */}
          {`\u200B${common.today}`}
        </Text>
      )}
    </Face>
  );
}

interface FaceProps {
  size: CalendarSize;
  name: string;
  hint?: string | undefined;
  selected: boolean;
  today?: boolean | undefined;
  /** Sınırın dışında: basılmaz. */
  closed: boolean;
  /** Basılınca nedeni yazılır, seçilmez. */
  unavailable?: boolean | undefined;
  onPress: () => void;
  children: React.ReactNode;
}

/** Yastık kutu: gün, ay ya da yıl. */
function Face({ size, name, hint, selected, today, closed, unavailable, onPress, children }: FaceProps) {
  const t = useTokens();
  const { calendar: token } = t;
  const radius = token.radius[size];
  const line = t.lineWidth.control;
  return (
    <PressBox
      aria-label={name}
      accessibilityHint={hint}
      onPress={onPress}
      inactive={closed}
      sound={unavailable ? null : 'select'}
      haptic={unavailable ? null : 'tap'}
      pressedFill={unavailable ? 'transparent' : token.pressed}
      radius={radius}
      line={line}
      {...pressedState(selected)}
      {...(unavailable && { accessibilityState: { disabled: true, selected } })}
      style={[styles.cell, styles.face, { minHeight: token.day[size], borderWidth: line, borderColor: today ? token.today : 'transparent' }]}
    >
      <Animated.View style={[styles.ground, { margin: -line, borderRadius: radius, backgroundColor: token.selected, opacity: selected ? 1 : t.opacity.hidden }, transition(t.motion.state, 'opacity')]} />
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
  struck: { textDecorationLine: 'line-through' },
});
