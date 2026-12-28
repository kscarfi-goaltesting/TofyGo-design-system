import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { commonTexts, LessonProgressTexts, useLessonProgress, useMessages, type LessonProgressProps as CoreLessonProgressProps } from '@ds/core';
import { CloseIcon } from '@ds/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useWideItem } from '../internal/container.tsx';
import { animate, transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemPrint } from '../internal/emblem.tsx';
import { pat } from '../internal/word-face.tsx';

export interface LessonProgressProps extends CoreLessonProgressProps, NativeProps {}

/** Çubuk "Next" ile ilerler, cevap anında kıpırdamaz. Dolu kısmın ucunda tek bir amblem yürür; doğru ve henüz değil aynı adımdır. */
export function LessonProgress({ value: asked, total: count, label, lessonId, onClose, testID, style, ref }: LessonProgressProps) {
  const messages = useMessages(LessonProgressTexts);
  const { close } = useMessages(commonTexts);
  const t = useTokens();
  const { value, total, ratio } = useLessonProgress({ value: asked, total: count, lessonId });
  const { closePull, height, walker, radius, empty, full, walkerColor } = t.progress;
  // Açılışta duran amblem kıpırdamaz, yalnızca ilerleyen çubukla birlikte basar.
  const [first] = useState(value);
  // Çubuğun kendi eni yoktur: satırda, ızgarada ve ortalanan dizide kalan yeri alır.
  const wideItem = useWideItem();
  const [width, setWidth] = useState(Infinity);
  // Uzun derste ilk adım da amblemi sığdırır.
  const shown = value > 0 ? Math.max(ratio, height.lg / width) : 0;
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
          <Animated.View style={[StyleSheet.absoluteFill, { borderRadius: radius, backgroundColor: full, transform: [{ translateX: `${(shown - 1) * 100}%` }] }, transition(t.motion.progress, 'transform')]}>
            {/* Yolun yönüne bakar. Çubuk yerine varınca bir kez basar. */}
            <Animated.View key={value} style={[styles.walker, { top: (height.lg - walker.size) / 2, right: walker.inset, width: walker.size, height: walker.size }, value !== first && animate([pat(t), t.motion.notch])]}>
              <View style={styles.ahead}>
                <EmblemPrint size={walker.size} color={walkerColor} />
              </View>
            </Animated.View>
          </Animated.View>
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
  walker: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  ahead: { transform: [{ rotate: '90deg' }] },
  number: { fontVariant: ['tabular-nums'], textAlign: 'right' },
  over: { position: 'absolute', right: 0, left: 0 },
});
