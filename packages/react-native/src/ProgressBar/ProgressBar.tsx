import { useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { clampNumber, formatNumber, letterWidth, longestWord, ProgressBarTexts, ratioOf, useLocale, useMessages, warnOnce, type ProgressBarProps as CoreProgressBarProps } from '@ds/core';
import { CheckCircleIcon } from '@ds/icons';
import { useApp, useTokens } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { useAnnounce } from '../internal/announce.ts';
import { useWideItem } from '../internal/container.tsx';
import { StatusIcon } from '../internal/field.tsx';
import { Mark } from '../internal/Mark.tsx';
import { animate, transition, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { fromTokens } from '../internal/styles.ts';
import { useTextScale } from '../internal/text-scale.ts';

export interface ProgressBarProps extends CoreProgressBarProps, NativeProps {}

/** Süresi bilinmeyen iş: parça gidip gelir. */
const wait = fromTokens<Keyframes>((t) => {
  const far = `${(1 / t.progressBar.waitWidth - 1) * 100}%` as const;
  return { '0%': { transform: [{ translateX: '0%' }] }, '50%': { transform: [{ translateX: far }] }, '100%': { transform: [{ translateX: '0%' }] } };
});

export function ProgressBar({ label, hideLabel, value, max: whole = 100, valueLabel, status = 'default', message, size = 'md', testID, style, ref }: ProgressBarProps) {
  const messages = useMessages(ProgressBarTexts);
  const { locale } = useLocale();
  const { audience } = useApp();
  const t = useTokens();
  const wideItem = useWideItem();
  const stopped = status === 'danger';
  useAdultOnly('danger', stopped);
  warnOnce(stopped && !message && 'progress-bar:message', `Duran işin nedeni yazmıyor: "${label}". Renk tek başına anlatmaz, \`message\` ile ne olduğunu ve ne yapılacağını yaz.`);
  const shown = useRef(false);
  useAnnounce(message, shown);
  // Boş ders ya da daha gelmemiş sayı: çubuk boş durur.
  const max = clampNumber(whole, { min: 0 });
  const number = value === null ? null : clampNumber(value, { min: 0, max });
  const written = [number ?? 0, max].map((part) => formatNumber(part, locale)) as [string, string];
  const text = number === null ? messages.unknown : (valueLabel ?? messages.short(...written));
  if (audience === 'child' && valueLabel?.includes('%')) warnOnce('progress-bar:percent', `Çocuk ekranında yüzde yazılmaz: "${valueLabel}". "6 / 10" gibi sayılabilen bir şey yaz.`);
  const { height, radius, empty, full } = t.progress;
  const sizes = t.progressBar;
  // Ad en uzun kelimesi kadar yer ister, yanına sığmayan sayı alta iner. `minWidth` olsaydı kaptan uzun bir kelime satırı taşırırdı.
  const word = longestWord(label) * letterWidth * sizes.label.fontSize * useTextScale(sizes.label.fontSize);
  const gaps = { rowGap: sizes.gap, columnGap: sizes.space };

  const waits = number === null && !stopped;

  const track = (
    <View style={[styles.track, hideLabel && [styles.grow, { flexBasis: sizes.least }], { height: height[size], borderRadius: radius, backgroundColor: empty }]}>
      <Animated.View
        key={waits ? 'waiting' : 'known'}
        style={[
          { height: '100%', borderRadius: radius, backgroundColor: stopped ? sizes.dangerFill : full },
          waits
            ? [{ width: `${sizes.waitWidth * 100}%` }, animate([wait(t), t.motion.loading, { loop: true }])]
            : [{ transform: [{ translateX: `${(ratioOf(number ?? 0, max) - 1) * 100}%` }] }, transition(t.motion.progress, 'transform')],
        ]}
      />
    </View>
  );
  const count = (
    <View style={[styles.value, { gap: t.space.xs }]}>
      {/* İşaretin yeri baştan ayrılır. Çubuğun yanında o yer boşluk gibi görünürdü; dolu çubukla sayı orada yeter. */}
      {!hideLabel && <Mark icon={CheckCircleIcon} visible={max > 0 && number === max} tone="correct" />}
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
      accessibilityHint={message}
      aria-valuetext={number === null ? messages.unknown : (valueLabel ?? messages.value(...written))}
      style={[hideLabel && styles.row, gaps, wideItem, style]}
    >
      {hideLabel ? (
        <>
          {track}
          {count}
        </>
      ) : (
        <>
          <View style={[styles.text, gaps]}>
            <Text style={[sizes.label, styles.name, { flexBasis: word, color: t.text.default }]}>{label}</Text>
            {count}
          </View>
          {track}
        </>
      )}
      {message && (
        <View style={[styles.message, hideLabel && styles.whole, { gap: sizes.gap }]}>
          <StatusIcon status={status} />
          <Text style={[t.type.helper, styles.label, { color: stopped ? t.text.danger : t.text.default }]}>{message}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  text: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end' },
  name: { flexGrow: 1, flexShrink: 1 },
  label: { flexShrink: 1 },
  value: { flexDirection: 'row', alignItems: 'center', maxWidth: '100%', marginStart: 'auto' },
  number: { flexShrink: 1, fontVariant: ['tabular-nums'] },
  // İkon ilk satırın hizasında durur: gerilirse iki satırlık cümlenin ortasına iner.
  message: { flexDirection: 'row', alignItems: 'flex-start' },
  whole: { width: '100%' },
  track: { overflow: 'hidden' },
  grow: { flexGrow: 1, flexShrink: 1 },
});
