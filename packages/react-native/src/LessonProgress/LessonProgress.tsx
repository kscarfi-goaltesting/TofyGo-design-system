import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useLessonProgress, useMessages, type LessonProgressProps as CoreLessonProgressProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface LessonProgressProps extends CoreLessonProgressProps, NativeProps {}

/** Çubuk "Next" ile ilerler, cevap anında kıpırdamaz. Geçilen her soru bir çentik bırakır; doğru ve henüz değil aynıdır. */
export function LessonProgress({ value: asked, total: count, label, lessonId, testID, style, ref }: LessonProgressProps) {
  const messages = useMessages();
  const t = useTokens();
  const { value, total, ratio } = useLessonProgress({ value: asked, total: count, lessonId });
  const { height, notch, radius, empty, full, notchColor } = t.progress;
  const number = [t.type.helperStrong, styles.number, { color: t.text.default }];
  return (
    <View
      ref={ref}
      testID={testID}
      role="progressbar"
      accessible
      aria-label={label ?? messages.LessonProgress.label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={value}
      aria-valuetext={messages.LessonProgress.value(value, total)}
      style={[styles.row, { gap: t.space.sm }, style]}
    >
      <View style={[styles.track, { height: height.lg, borderRadius: radius, backgroundColor: empty }]}>
        <Animated.View style={[StyleSheet.absoluteFill, { borderRadius: radius, backgroundColor: full, transform: [{ translateX: `${(ratio - 1) * 100}%` }] }, transition(t.motion.progress, 'transform')]} />
        {Array.from({ length: total - 1 }, (_, index) => {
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
        <Text style={[number, { opacity: t.opacity.hidden }]}>{messages.LessonProgress.short(total, total)}</Text>
        <Text style={[number, styles.over]}>{messages.LessonProgress.short(value, total)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  track: { flex: 1, minWidth: 0, overflow: 'hidden' },
  notch: { position: 'absolute' },
  number: { fontVariant: ['tabular-nums'], textAlign: 'right' },
  over: { position: 'absolute', right: 0, left: 0 },
});
