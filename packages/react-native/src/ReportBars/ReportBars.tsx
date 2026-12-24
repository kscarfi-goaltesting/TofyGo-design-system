import { useState } from 'react';
import { StyleSheet, Text as NativeText, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { clampNumber, formatNumber, ratioOf, reportPrints, ReportBarsTexts, useLocale, useMessages, type ReportBarsProps as CoreReportBarsProps } from '@tofygo/core';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { Text } from '../Text/Text.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { useAtLeast, useRowItem } from '../internal/container.tsx';
import { animate, fade, settleFrom, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PawPrint } from '../internal/paw.tsx';
import { fromTokens } from '../internal/styles.ts';

export interface ReportBarsProps extends CoreReportBarsProps, NativeProps {}

const settle = fromTokens((t) => settleFrom(t.scale.mark));
const grow: Keyframes = { from: { transform: [{ translateX: '-100%' }] }, to: { transform: [{ translateX: '0%' }] } };

export function ReportBars({ caption, items: given, max, marks = 'bar', loading, emptyText, size = 'md', testID, style, ref }: ReportBarsProps) {
  const messages = useMessages(ReportBarsTexts);
  const { locale } = useLocale();
  const items = given.map((item) => ({ ...item, value: clampNumber(item.value) }));
  const t = useTokens();
  const wide = useAtLeast('sm');
  const rowItem = useRowItem();
  // Sayı sütunu en geniş sayı kadardır: bütün çubuklar aynı ölçekle uzar.
  const [widths, setWidths] = useState<Readonly<Record<string, number>>>({});
  const column = Math.max(0, ...items.map((item) => widths[item.id] ?? 0));
  const token = t.reportBars;
  const longest = Math.max(...items.map((item) => item.value));
  const scale = max ?? longest;
  const prints =
    marks === 'paw'
      ? reportPrints(
          items.map((item) => item.value),
          max,
        )
      : null;
  // Dar kapta izler birlikte küçülür, alt satıra inmez.
  const [room, setRoom] = useState(Infinity);
  const print = prints ? Math.min(token.print.size[size], (room - (prints - 1) * token.print.gap) / prints) : 0;
  const ink = { color: t.text.default };
  return (
    <View ref={ref} testID={testID} style={[rowItem, style]}>
      <NativeText style={[token.caption, { color: t.text.soft, marginBottom: token.captionGap }]}>{caption}</NativeText>
      {loading ? (
        <Skeleton label={messages.loading} count={items.length || 4} />
      ) : items.length === 0 ? (
        <Text>{emptyText ?? messages.empty}</Text>
      ) : (
        <View style={{ gap: token.rowGap[size] }}>
          {items.map(({ id, label, value, valueLabel }, index) => {
            const text = valueLabel ?? formatNumber(value, locale);
            const first = value === longest;
            return (
              <View key={id} accessible aria-label={`${label}, ${text}`} style={wide ? [styles.row, { gap: token.space }] : { gap: token.labelGap }}>
                <NativeText style={[token.label, ink, wide && styles.label]}>{label}</NativeText>
                <View style={[styles.row, { gap: token.space }, wide && styles.cell]}>
                  {prints ? (
                    <View style={[styles.row, styles.prints, { gap: token.print.gap }]} onLayout={({ nativeEvent }) => setRoom(nativeEvent.layout.width)}>
                      {Array.from({ length: prints }, (_, at) => (
                        <Animated.View
                          key={at}
                          testID={at < value ? 'print' : undefined}
                          style={at < value && animate([settle(t), t.motion.place, { delay: t.delay.bar * (index + at) }], [fade, t.motion.fade, { delay: t.delay.bar * (index + at) }])}
                        >
                          <PawPrint size={print} color={at < value ? token.print.full : token.print.empty} />
                        </Animated.View>
                      ))}
                    </View>
                  ) : (
                    <View style={[styles.track, { height: token.bar[size] }]}>
                      {value > 0 ? (
                        <Animated.View
                          testID="bar"
                          style={[
                            styles.bar,
                            {
                              width: `${ratioOf(value, scale) * 100}%`,
                              minWidth: token.least,
                              borderWidth: t.lineWidth.control,
                              borderRadius: token.barRadius[size],
                              borderColor: first ? token.fill.first : token.border,
                              backgroundColor: first ? token.fill.first : token.fill.rest,
                            },
                            animate([grow, t.motion.progress, { delay: t.delay.bar * index }], [fade, t.motion.fade, { delay: t.delay.bar * index }]),
                          ]}
                        />
                      ) : (
                        // Sıfırda çubuk yoktur: ölçeğin başladığı yerde ince bir çizgi durur, veri sanılmaz.
                        <Animated.View
                          testID="zero"
                          style={[styles.bar, { width: token.zero.width, backgroundColor: token.zero.fill }, animate([fade, t.motion.fade, { delay: t.delay.bar * index }])]}
                        />
                      )}
                    </View>
                  )}
                  <View style={[styles.value, { minWidth: column }]}>
                    <NativeText
                      numberOfLines={1}
                      onLayout={(event) => {
                        const width = Math.ceil(event.nativeEvent.layout.width);
                        setWidths((known) => (known[id] === width ? known : { ...known, [id]: width }));
                      }}
                      style={[token.value, styles.number, ink]}
                    >
                      {text}
                    </NativeText>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  label: { flex: 2, minWidth: 0 },
  cell: { flex: 3, minWidth: 0 },
  track: { flex: 1, minWidth: 0, overflow: 'hidden' },
  prints: { flex: 1, minWidth: 0 },
  bar: { height: '100%' },
  value: { alignItems: 'flex-end' },
  number: { fontVariant: ['tabular-nums'] },
});
