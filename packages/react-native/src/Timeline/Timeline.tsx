import { useState } from 'react';
import { StyleSheet, Text as NativeText, View, type ViewStyle } from 'react-native';
import Animated, { Easing, LinearTransition } from 'react-native-reanimated';
import { AlertTexts, isInstant, timelineDays, TimelineTexts, TimestampTexts, timeText, timeWords, useLocale, useMessages, type MessageTone, type TimelineEntry, type TimelineProps as CoreTimelineProps } from '@ds/core';
import { CheckCircleIcon, InfoIcon, NotYetIcon, WarningIcon, type IconData } from '@ds/icons';
import type { Tokens } from '@ds/tokens/native';
import { useTokens } from '../AppProvider/context.ts';
import { Icon } from '../Icon/Icon.tsx';
import { Text } from '../Text/Text.tsx';
import { Timestamp } from '../Timestamp/Timestamp.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { ContainerScope, useBasisItem, useContainer } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { useLitTokens } from '../internal/lit.tsx';
import { animate, fade, rise } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useReaderNow } from '../internal/reader-now.ts';
import { fromTokens } from '../internal/styles.ts';
import { useTextScale } from '../internal/text-scale.ts';
import { useWordWidth, wordOrBelow } from '../internal/word-width.ts';

export interface TimelineProps extends CoreTimelineProps, NativeProps {}

/** Renk tek başına anlam taşımaz: ikonu verilmeyen tonun kendi ikonu vardır. */
const icons: Record<MessageTone, IconData> = { info: InfoIcon, correct: CheckCircleIcon, 'not-yet': NotYetIcon, danger: WarningIcon };

/** Yeni olay üstten yerine oturur, öbürleri kayarak yer açar. */
const fall = fromTokens((t: Tokens) => rise(-t.offset.enter));
const makeRoom = fromTokens(({ motion: { slide } }: Tokens) => (slide.duration > 0 ? LinearTransition.duration(slide.duration).easing(Easing.bezier(...slide.easing)) : undefined));

/** İkonlu nokta. Renkleri Alert'in yastığındandır; sonucun yastığı her temada ışıklıdır. */
function Cushion({ icon, tone, side }: { icon: IconData; tone: MessageTone | undefined; side: number }) {
  const { notice, radius } = useLitTokens(tone === 'correct' || tone === 'not-yet');
  const key = tone === 'not-yet' ? 'notYet' : (tone ?? 'neutral');
  return (
    <View style={[styles.cushion, { width: side, height: side, borderRadius: radius.full, backgroundColor: notice.cushion[key] }]}>
      <InkContext value={notice.icon[key]}>
        <Icon icon={icon} tone="inherit" />
      </InkContext>
    </View>
  );
}

/** Solda yol, sağda olaylar. Her satır kendi yolunun iki parçasını çizer: üstündeki noktaya giden ve altındakine giden. */
export function Timeline({ label, entries, empty, size = 'md', testID, style, ref }: TimelineProps) {
  const t = useTokens();
  const token = t.timeline;
  const texts = useMessages(TimelineTexts);
  const near = useMessages(TimestampTexts);
  const tones = useMessages(AlertTexts);
  const { locale } = useLocale();
  const now = useReaderNow();
  const place = useBasisItem(t.size.content.narrow);
  const { reached, width, onLayout } = useContainer();
  const title = token.title[size];
  const grown = useTextScale(title.lineHeight);
  const word = useWordWidth();
  // Açılışta duran olaylar kıpırdamaz, yalnızca gözün önünde gelen olay oynar.
  const [known] = useState(() => new Set(entries.map(({ id }) => id)));
  useAdultOnly('danger', entries.some(({ tone }) => tone === 'danger'));

  const days = timelineDays(entries, now, locale, near);
  const order = days.flatMap(({ events }) => events);

  // Hiçbir olayda ikon yoksa noktalar kabın kenarına yaslanır, solda boş sütun kalmaz.
  const rail = entries.some(({ icon, tone }) => icon ?? tone) ? token.circle[size] : token.dot[size];
  // Noktanın kutusu en az başlığın bir satırı kadardır: nokta hep ilk satırın ortasındadır.
  const line = title.lineHeight * grown;
  const box = Math.max(rail, line);
  // Yer varken saat başlığın karşısındadır. Eşik yazıyla birlikte büyür.
  const wide = reached.includes('sm') && (width === null || width >= t.breakpoint.sm * grown);
  const arrive = animate([fall(t), t.motion.place], [fade, t.motion.fade]);
  const isNew = ({ id }: TimelineEntry) => !known.has(id);

  const path = (shown: boolean, shape: ViewStyle) => <View style={[{ width: token.line, backgroundColor: shown ? token.lineColor : 'transparent' }, shape]} />;
  const rung = (icon: IconData | undefined, tone: MessageTone | undefined, first: boolean, last: boolean, dot = token.dotColor) => (
    <View style={[styles.rail, { width: rail, gap: token.lineGap }]}>
      {path(!first, { height: (box - (icon ? rail : token.dot[size])) / 2 })}
      {icon ? <Cushion icon={icon} tone={tone} side={rail} /> : <View style={{ width: token.dot[size], height: token.dot[size], borderRadius: t.radius.full, backgroundColor: dot }} />}
      {!last && path(true, { flex: 1, minHeight: token.gap[size] })}
    </View>
  );
  const body = { gap: t.inner.xs, paddingTop: token.lineGap + (box - line) / 2 };

  const row = (entry: TimelineEntry) => {
    const { id, title: name, description, at, tone, icon = tone && icons[tone] } = entry;
    const last = entry === order.at(-1);
    const beside = [styles.time, size === 'md' && !wide && styles.under];
    const time = isInstant(at) ? (
      <Timestamp value={at} format="time" size="helper" tone="soft" style={beside} />
    ) : (
      timeWords(at) && (
        <Text size="helper" tone="soft" style={beside}>
          {timeWords(at)}
        </Text>
      )
    );
    return (
      <Animated.View key={id} role="listitem" accessible aria-label={[tone ? `${tones[tone]}: ${name}` : name, timeText(at), description].filter(Boolean).join(', ')} layout={makeRoom(t)} style={[styles.row, { columnGap: token.inset }, isNew(entry) && arrive]}>
        {rung(icon, tone, entry === order[0], last)}
        <View style={[styles.rest, body, { paddingBottom: last ? 0 : token.gap[size] }]}>
          {/* Saat başlığın karşısındadır, saatler bir sütun olur. Başlığın en uzun kelimesi sığmazsa altına iner. */}
          <View style={[styles.head, { columnGap: t.space.sm, rowGap: t.inner.xs }]}>
            <NativeText style={[title, styles.name, wordOrBelow(word(name, title)), { color: t.text.default }]}>{name}</NativeText>
            {time}
          </View>
          {description && (
            <Text size="helper" tone="soft">
              {description}
            </Text>
          )}
        </View>
      </Animated.View>
    );
  };

  const none = order.length === 0;
  return (
    <View ref={ref} testID={testID} role={none ? undefined : 'list'} aria-label={label} onLayout={onLayout} style={[{ maxWidth: t.measure }, place, style]}>
      <ContainerScope reached={reached}>
        {none && (
          <View style={[styles.row, { columnGap: token.inset }]}>
            {rung(undefined, undefined, true, true, token.lineColor)}
            <Text tone="soft" style={[styles.rest, { paddingTop: body.paddingTop }]}>
              {empty ?? texts.empty}
            </Text>
          </View>
        )}
        {days.flatMap(({ key, name, events }) => [
          // Gün başlığı yazıların hizasındadır, yol yanından geçer: geçmiş gün gün kopmaz.
          name !== undefined && (
            <Animated.View key={key} layout={makeRoom(t)} style={[styles.row, { columnGap: token.inset }, events.every(isNew) && arrive]}>
              <View style={[styles.rail, { width: rail }]}>{path(events[0] !== order[0], styles.rest)}</View>
              <NativeText style={[token.day, styles.rest, { color: t.text.soft, paddingTop: events[0] === order[0] ? 0 : t.inner.md, paddingBottom: t.inner.xs }]}>{name}</NativeText>
            </Animated.View>
          ),
          ...events.map(row),
        ])}
      </ContainerScope>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  rail: { alignItems: 'center' },
  rest: { flex: 1 },
  cushion: { alignItems: 'center', justifyContent: 'center' },
  head: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline' },
  name: { maxWidth: '100%' },
  time: { fontVariant: ['tabular-nums'] },
  under: { flexBasis: '100%' },
});
