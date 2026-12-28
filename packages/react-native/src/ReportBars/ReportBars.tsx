import { use, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, Text as NativeText, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { clampNumber, formatNumber, ratioOf, reportPrints, ReportBarsTexts, useFresh, useLocale, useMessages, type ReportBarsProps as CoreReportBarsProps } from '@ds/core';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { Text } from '../Text/Text.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAtLeast, useWideItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { animate, fade, settleFrom, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemPrint } from '../internal/emblem.tsx';
import { PressBox, pressedState } from '../internal/press.tsx';
import { RevealContext } from '../internal/screen.ts';
import { SectionArrow } from '../internal/section.tsx';
import { StateLayer } from '../internal/StateLayer.tsx';
import { fromTokens } from '../internal/styles.ts';
import { useTextScale } from '../internal/text-scale.ts';

export interface ReportBarsProps extends CoreReportBarsProps, NativeProps {}

const settle = fromTokens((t) => settleFrom(t.scale.mark));
const grow: Keyframes = { from: { transform: [{ translateX: '-100%' }] }, to: { transform: [{ translateX: '0%' }] } };

export function ReportBars({ caption, items: given, max, marks = 'bar', selected, onSelectedChange, detail, loading, emptyText, size = 'md', testID, style, ref }: ReportBarsProps) {
  const messages = useMessages(ReportBarsTexts);
  const { locale } = useLocale();
  const items = given.map((item) => ({ ...item, value: clampNumber(item.value) }));
  const t = useTokens();
  const wide = useAtLeast('sm');
  const wideItem = useWideItem();
  // Sayı sütunu en geniş sayı kadardır: bütün çubuklar aynı ölçekle uzar.
  const [widths, setWidths] = useState<Readonly<Record<string, number>>>({});
  const column = Math.max(0, ...items.map((item) => widths[item.id] ?? 0));
  const token = t.reportBars;
  // Adın sütunu kapla büyümez: çubuk geniş ekranda da adının yanında başlar. Büyük yazıyla açılır, satırın beşte ikisini geçmez.
  const name = { width: token.name * useTextScale(token.label.fontSize), maxWidth: '40%' } as const;
  const longest = Math.max(...items.map((item) => item.value));
  const scale = max ?? longest;
  const prints =
    marks === 'bar'
      ? null
      : reportPrints(
          items.map((item) => item.value),
          max,
        );
  const [room, setRoom] = useState(Infinity);
  const ink = { color: t.text.default };
  const rows = items.map(({ id, label, value, valueLabel }, index) => {
    const text = valueLabel ?? formatNumber(value, locale);
    // Seçim varken koyu olan seçilendir, yoksa en uzunu.
    const first = selected ? id === selected : value === longest;
    return {
      id,
      label,
      text,
      content: (
        <>
          <NativeText style={[token.label, ink, wide && name]}>
            {label}
            {/* Görünen yazı da adı gibi okunur: "Main idea 5". */ ' '}
          </NativeText>
          <View testID="cell" onLayout={({ nativeEvent }) => setRoom(nativeEvent.layout.width)} style={[styles.row, { gap: prints ? token.print.valueGap : token.space }, wide && styles.cell]}>
            {prints ? <Counted count={prints} value={value} index={index} marks={marks} size={size} room={room - column - token.print.valueGap} /> : <Bar ratio={ratioOf(value, scale)} value={value} index={index} first={first} size={size} />}
            <View style={prints ? styles.beside : [styles.value, { minWidth: column }]}>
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
        </>
      ),
    };
  });
  const line = wide ? [styles.row, { gap: token.space }] : { gap: token.labelGap };
  return (
    <View ref={ref} testID={testID} style={[wideItem, style]}>
      <NativeText style={[token.caption, { color: t.text.soft, marginBottom: token.captionGap }]}>{caption}</NativeText>
      {loading ? (
        <Skeleton label={messages.loading} count={items.length || 4} />
      ) : items.length === 0 ? (
        <Text>{emptyText ?? messages.empty}</Text>
      ) : selected !== undefined ? (
        <PressRows caption={caption} rows={rows} line={line} selected={selected} onSelectedChange={onSelectedChange} detail={detail} />
      ) : (
        <View style={{ gap: token.rowGap[size] }}>
          {rows.map(({ id, label, text, content }) => (
            <View key={id} accessible aria-label={`${label}, ${text}`} style={line}>
              {content}
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

type Size = NonNullable<ReportBarsProps['size']>;

function Bar({ ratio, value, index, first, size }: { ratio: number; value: number; index: number; first: boolean; size: Size }) {
  const t = useTokens();
  const token = t.reportBars;
  return (
    <View style={[styles.track, { height: token.bar[size] }]}>
      {value > 0 && (
        <Animated.View
          testID="bar"
          style={[
            styles.bar,
            { width: `${ratio * 100}%`, minWidth: token.least, borderRadius: token.barRadius[size], backgroundColor: first ? token.fill.first : token.fill.rest },
            animate([grow, t.motion.progress, { delay: t.delay.bar * index }], [fade, t.motion.fade, { delay: t.delay.bar * index }]),
          ]}
        />
      )}
    </View>
  );
}

/** Sayının kendisi kadar iz: küçük kareler ya da amblemler. Kendi boyları kadar yer tutar; dar kapta birlikte küçülür, alt satıra inmez. */
function Counted({ count, value, index, marks, size, room }: { count: number; value: number; index: number; marks: ReportBarsProps['marks']; size: Size; room: number }) {
  const t = useTokens();
  const { print, count: square } = t.reportBars;
  const isSquare = marks === 'count';
  const gap = isSquare ? square.gap : print.gap;
  // Kare beşerli sayılır: beşinciden sonra aralık açılır.
  const five = isSquare ? square.five : 0;
  const side = Math.max(0, Math.min((isSquare ? square : print).size[size], (room - (count - 1) * gap - Math.floor((count - 1) / 5) * five) / count));
  return (
    <View style={[styles.row, { gap }]}>
      {Array.from({ length: count }, (_, at) => {
        const full = at < value;
        const delay = t.delay.bar * (index + at);
        return (
          <Animated.View
            key={at}
            testID={full ? 'print' : undefined}
            style={[full && animate([settle(t), t.motion.place, { delay }], [fade, t.motion.fade, { delay }]), at > 0 && at % 5 === 0 && { marginStart: five }]}
          >
            {isSquare ? (
              <View style={{ width: side, height: side, borderWidth: t.lineWidth.control, borderRadius: square.radius[size], borderColor: full ? square.full : square.empty, backgroundColor: full ? square.full : undefined }} />
            ) : (
              <EmblemPrint size={side} color={full ? print.full : print.empty} />
            )}
          </Animated.View>
        );
      })}
    </View>
  );
}

interface Row {
  id: string;
  label: string;
  text: string;
  content: ReactNode;
}

interface PressRowsProps extends Pick<ReportBarsProps, 'selected' | 'onSelectedChange' | 'detail'> {
  caption: string;
  rows: Row[];
  line: object;
}

/**
 * Basılan satırlar: her biri adını ve sayısını birlikte söyleyen bir butondur. Zemin ve çerçeve satırla birlikte altında açılan parçayı da sarar.
 * Seçili satır renginin yanında kalın çerçevesiyle de ayrılır.
 */
function PressRows({ caption, rows, line, selected, onSelectedChange, detail }: PressRowsProps) {
  const t = useTokens();
  const token = t.reportBars.press;
  const reveal = use(RevealContext);
  const [, moved] = useFresh(selected);
  const boxes = useRef<Record<string, HostInstance | null>>({});
  /** Parmağın değdiği satır ve o andaki yeri. */
  const touched = useRef<{ id: string; top?: number } | null>(null);
  // Yukarıdaki satır kapanınca basılan satır yerinde kalır. Yeri ölçülemediyse ekran kendiliğinden durduğu yerde durur.
  useLayoutEffect(() => {
    const last = touched.current;
    touched.current = null;
    if (last?.top !== undefined) reveal?.(boxes.current[last.id] ?? null, 'hold', last.top);
  }, [selected, reveal]);
  const touch = (id: string) => {
    const now: { id: string; top?: number } = { id };
    touched.current = now;
    boxes.current[id]?.measureInWindow((_x, top) => {
      now.top = top;
    });
  };
  const press = (id: string) => {
    // Ekran okuyucu parmak değdirmeden basar: başka satırda yarım kalan dokunuşun yeri ona geçmez.
    if (touched.current?.id !== id) touched.current = null;
    if (id !== selected) onSelectedChange?.(id);
    else if (detail) onSelectedChange?.(null);
  };
  const bleed = { marginHorizontal: -token.bleed, borderRadius: token.radius };
  return (
    <View role="list" aria-label={caption} style={{ gap: token.gap }}>
      {rows.map(({ id, label, text, content }) => {
        const isSelected = id === selected;
        const isOpen = isSelected && detail !== undefined;
        return (
          <View key={id} role="listitem" style={bleed}>
            <StateLayer under visible={isSelected} fill={token.selected} border={token.border} line={t.lineWidth.selected} radius={token.radius} />
            <PressBox
              still
              ref={(box) => {
                boxes.current[id] = box;
              }}
              onDown={() => touch(id)}
              onPress={() => press(id)}
              moment="select"
              pressedFill={isSelected ? token.selectedPressed : token.pressed}
              radius={token.radius}
              within={isSelected ? t.lineWidth.selected : 0}
              aria-label={`${label}, ${text}`}
              {...(detail ? { 'aria-expanded': isOpen } : pressedState(isSelected))}
              style={[styles.row, { gap: t.reportBars.space, minHeight: t.size.touch, paddingVertical: token.padding, paddingHorizontal: token.bleed }]}
            >
              <View style={[styles.cell, line]}>{content}</View>
              {detail && (
                <InkContext value={t.text.soft}>
                  <SectionArrow isOpen={isOpen} />
                </InkContext>
              )}
            </PressBox>
            {isOpen && (
              <Animated.View role="group" aria-label={label} style={[{ paddingHorizontal: token.bleed, paddingBottom: token.detail }, moved && animate([fade, t.motion.fade])]}>
                {detail(id)}
              </Animated.View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  cell: { flex: 1, minWidth: 0 },
  track: { flex: 1, minWidth: 0, overflow: 'hidden' },
  bar: { height: '100%' },
  value: { alignItems: 'flex-end' },
  beside: { alignItems: 'flex-start' },
  number: { fontVariant: ['tabular-nums'] },
});
