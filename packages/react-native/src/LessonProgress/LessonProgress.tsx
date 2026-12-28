import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { commonTexts, LessonProgressTexts, mostPrints, useLessonProgress, useMessages, type LessonProgressProps as CoreLessonProgressProps } from '@ds/core';
import { CloseIcon } from '@ds/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useWideItem } from '../internal/container.tsx';
import { transition, transitions } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemPrint } from '../internal/emblem.tsx';

export interface LessonProgressProps extends CoreLessonProgressProps, NativeProps {}

/** Çubuk "Next" ile ilerler, cevap anında kıpırdamaz. Biten her soru bir amblem bırakır; doğru ve henüz değil aynıdır. */
export function LessonProgress({ value: asked, total: count, label, lessonId, onClose, testID, style, ref }: LessonProgressProps) {
  const messages = useMessages(LessonProgressTexts);
  const { close } = useMessages(commonTexts);
  const t = useTokens();
  const { value, total, ratio } = useLessonProgress({ value: asked, total: count, lessonId });
  const { closePull, height, notch, print, radius, empty, full, notchColor, printColor } = t.progress;
  // Çubuğun kendi eni yoktur: satırda, ızgarada ve ortalanan dizide kalan yeri alır.
  const wideItem = useWideItem();
  const [width, setWidth] = useState(Infinity);
  // İz sorusunun payını aşmaz: dar çubukta küçülür, yanındakine binmez.
  const size = Math.min(print.size, (t.lessonProgress.printShare * width) / total);
  const number = [t.type.helperStrong, styles.number, { color: t.text.default }];
  return (
    <View ref={ref} testID={testID} style={[styles.row, { gap: t.space.xs }, wideItem, styles.whole, style]}>
      {/* Kapatma butonunun kutusu değil çarpısı içeriğin kenarına hizalanır, sayfa başlığındaki geri oku gibi. */}
      {onClose && (
        <View style={{ marginLeft: -closePull }}>
          <IconButton icon={CloseIcon} label={close} size="md" onPress={onClose} />
        </View>
      )}
      <View
        role="progressbar"
        accessible
        aria-label={label ?? messages.label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={value}
        aria-valuetext={messages.value(value, total)}
        style={[styles.row, styles.bar, { gap: t.space.sm }]}
      >
        <View onLayout={({ nativeEvent: { layout } }) => setWidth(layout.width)} style={[styles.track, { minWidth: t.lessonProgress.least, height: height.lg, borderRadius: radius, backgroundColor: empty }]}>
          <Animated.View style={[StyleSheet.absoluteFill, { borderRadius: radius, backgroundColor: full, transform: [{ translateX: `${(ratio - 1) * 100}%` }] }, transition(t.motion.progress, 'transform')]} />
          {total <= mostPrints &&
            Array.from({ length: total }, (_, index) => {
              const done = index < value;
              // Yolun yönüne basar: parçalar ileri bakar. İzler bir yukarı bir aşağı durur.
              const place = [{ translateY: index % 2 ? print.sway : -print.sway }, { rotate: '90deg' }];
              return (
                <Animated.View
                  key={index}
                  style={[
                    styles.print,
                    {
                      width: size,
                      height: size,
                      // İz her sorunun payının ortasına basar: dar çubukta da uçta kesilmez.
                      left: `${((index + 0.5) / total) * 100}%`,
                      top: (height.lg - size) / 2,
                      marginLeft: -size / 2,
                      opacity: done ? 1 : t.opacity.hidden,
                      transform: [...place, { scale: done ? 1 : t.scale.stamp }],
                    },
                    done && transitions([t.motion.notch, 'opacity'], [t.motion.notch, 'transform']),
                  ]}
                >
                  <EmblemPrint size={size} color={printColor} />
                </Animated.View>
              );
            })}
          {Array.from({ length: total <= mostPrints ? 0 : total - 1 }, (_, index) => {
            const passed = index + 1 < value;
            return (
              <Animated.View
                key={index}
                style={[
                  styles.notch,
                  { width: notch.width, height: notch.height, borderRadius: radius, backgroundColor: notchColor, left: `${((index + 1) / total) * 100}%`, top: (height.lg - notch.height) / 2, marginLeft: -notch.width / 2, opacity: passed ? 1 : t.opacity.hidden },
                  passed && transition(t.motion.notch, 'opacity'),
                ]}
              />
            );
          })}
        </View>
        {/* En uzun sayının yeri baştan ayrılır: "10 / 10" gelince çubuk kısalmaz. */}
        <View aria-hidden>
          <Text style={[number, { opacity: t.opacity.hidden }]}>{messages.short(total, total)}</Text>
          <Text style={[number, styles.over]}>{messages.short(value, total)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  // Tabanı içindekidir, ondan dar olmaz: sayı yanındaki yazının üstüne binmez, büyük yazıda satırdan taşmaz.
  whole: { flexShrink: 0, width: 'auto' },
  bar: { flexGrow: 1, flexShrink: 1 },
  track: { flex: 1, overflow: 'hidden' },
  notch: { position: 'absolute' },
  print: { position: 'absolute', justifyContent: 'center' },
  number: { fontVariant: ['tabular-nums'], textAlign: 'right' },
  over: { position: 'absolute', right: 0, left: 0 },
});
