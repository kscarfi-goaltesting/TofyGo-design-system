import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { clampNumber, formatNumber, ProgressBarTexts, ratioOf, useLocale, useMessages, warnOnce, type ProgressBarProps as CoreProgressBarProps } from '@tofygo/core';
import { CheckCircleIcon } from '@tofygo/icons';
import { useTofy, useTokens } from '../TofyProvider/context.ts';
import { useRowItem } from '../internal/container.tsx';
import { Mark } from '../internal/Mark.tsx';
import { animate, transition, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { fromTokens } from '../internal/styles.ts';

export interface ProgressBarProps extends CoreProgressBarProps, NativeProps {}

/** Süresi bilinmeyen iş: parça gidip gelir. */
const wait = fromTokens<Keyframes>((t) => {
  const far = `${(1 / t.progressBar.waitWidth - 1) * 100}%` as const;
  return { '0%': { transform: [{ translateX: '0%' }] }, '50%': { transform: [{ translateX: far }] }, '100%': { transform: [{ translateX: '0%' }] } };
});

export function ProgressBar({ label, hideLabel, value, max: whole = 100, valueLabel, size = 'md', testID, style, ref }: ProgressBarProps) {
  const messages = useMessages(ProgressBarTexts);
  const { locale } = useLocale();
  const { audience } = useTofy();
  const t = useTokens();
  const rowItem = useRowItem();
  // Boş ders ya da daha gelmemiş sayı: çubuk boş durur.
  const max = clampNumber(whole, { min: 0 });
  const number = value === null ? null : clampNumber(value, { min: 0, max });
  const written = [number ?? 0, max].map((part) => formatNumber(part, locale)) as [string, string];
  const text = number === null ? messages.unknown : (valueLabel ?? messages.short(...written));
  if (audience === 'child' && valueLabel?.includes('%')) warnOnce('progress-bar:percent', `Çocuk ekranında yüzde yazılmaz: "${valueLabel}". "6 / 10" gibi sayılabilen bir şey yaz.`);
  const { height, radius, empty, full } = t.progress;
  const sizes = t.progressBar;

  const track = (
    <View style={[styles.track, hideLabel && [styles.grow, { flexBasis: sizes.least }], { height: height[size], borderRadius: radius, backgroundColor: empty }]}>
      <Animated.View
        key={number === null ? 'waiting' : 'known'}
        style={[
          { height: '100%', borderRadius: radius, backgroundColor: full },
          number === null
            ? [{ width: `${sizes.waitWidth * 100}%` }, animate([wait(t), t.motion.loading, { loop: true }])]
            : [{ transform: [{ translateX: `${(ratioOf(number, max) - 1) * 100}%` }] }, transition(t.motion.progress, 'transform')],
        ]}
      />
    </View>
  );
  const count = (
    <View style={[styles.value, hideLabel && styles.under, { gap: t.space.xs }]}>
      <Mark icon={CheckCircleIcon} visible={max > 0 && number === max} tone="correct" />
      <Text style={[sizes.value, styles.number, { color: t.text.soft }]}>{text}</Text>
    </View>
  );
  return (
    <View
      ref={ref}
      testID={testID}
      role="progressbar"
      accessible
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      {...(number !== null && { 'aria-valuenow': number })}
      aria-valuetext={number === null ? messages.unknown : (valueLabel ?? messages.value(...written))}
      style={[hideLabel && styles.row, { gap: hideLabel ? sizes.space : sizes.gap }, rowItem, style]}
    >
      {hideLabel ? (
        <>
          {track}
          {count}
        </>
      ) : (
        <>
          <View style={[styles.text, { gap: sizes.space }]}>
            <Text style={[sizes.label, styles.label, { color: t.text.default }]}>{label}</Text>
            {count}
          </View>
          {track}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  text: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  label: { flexShrink: 1 },
  value: { flexDirection: 'row', alignItems: 'center', maxWidth: '60%' },
  under: { maxWidth: '100%', marginStart: 'auto' },
  number: { flexShrink: 1, fontVariant: ['tabular-nums'] },
  track: { overflow: 'hidden' },
  grow: { flexGrow: 1, flexShrink: 1 },
});
