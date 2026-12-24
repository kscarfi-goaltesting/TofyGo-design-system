import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GestureDetector, GestureHandlerRootView, useExclusiveGestures, usePanGesture, useTapGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { clampNumber, formatDuration, sliderRatio } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { transition } from './motion.ts';

/** Ekran okuyucunun bir kaydırışta ilerlettiği süre, saniye. */
const STEP = 5;
/** Parmak yana bu kadar kayınca sürükleme başlar; aşağı bu kadar kayarsa ekranın kendisi kayar. */
const START = 4;
const GIVE_UP = 12;

export interface ScrubberProps {
  label: string;
  /** Bulunduğu saniye. */
  position: number;
  /** Toplam saniye; daha bilinmiyorsa `null` ve çubuk kapalıdır. */
  duration: number | null;
  /** Ekran okuyucunun söylediği yer: "0:12 of 1:45". */
  describe: (current: string, total: string) => string;
  onSeek: (position: number) => void;
  /** Saatler çubuğun altında değil iki yanında durur: videonun alt sırası. */
  inline?: boolean | undefined;
}

/**
 * Sesin ve videonun ilerleme çubuğu. Topuz parmağı arayüz iş parçacığında izler.
 * Sürüklerken yalnızca çubuk ve saat oynar; ses parmak kalkınca oraya gider, arada kesik kesik çalmaz.
 */
export function Scrubber({ label, position, duration, describe, onSeek, inline }: ScrubberProps) {
  const t = useTokens();
  const { thumb, track, touch, full, empty, time } = t.player.scrubber;
  const [draft, setDraft] = useState<number | null>(null);
  const enabled = duration !== null;
  const max = duration ?? 1;
  const known = enabled ? clampNumber(position, { min: 0, max }) : 0;
  const shown = draft ?? known;
  const times = [formatDuration(shown), formatDuration(max)] as const;
  const lane = useSharedValue(0);
  const ratio = useSharedValue(sliderRatio(known, { min: 0, max }));
  const dragging = draft !== null;
  useEffect(() => {
    if (!dragging) ratio.set(sliderRatio(known, { min: 0, max }));
  }, [known, max, dragging, ratio]);

  const seek = (to: number) => {
    setDraft(null);
    onSeek(to);
  };
  const follow = (x: number) => {
    'worklet';
    ratio.value = lane.value > 0 ? Math.min(1, Math.max(0, (x - thumb / 2) / lane.value)) : 0;
    return ratio.value * max;
  };
  const pan = usePanGesture({
    enabled,
    testID: 'scrubber-drag',
    activeOffsetX: [-START, START],
    failOffsetY: [-GIVE_UP, GIVE_UP],
    onUpdate: (event) => {
      'worklet';
      // Saat saniyede bir değişir; bileşen her karede yenilenmez.
      scheduleOnRN(setDraft, Math.floor(follow(event.x)));
    },
    onDeactivate: (event) => {
      'worklet';
      if (event.canceled) scheduleOnRN(setDraft, null);
      else scheduleOnRN(seek, follow(event.x));
    },
  });
  const tap = useTapGesture({
    enabled,
    testID: 'scrubber-tap',
    onActivate: (event) => {
      'worklet';
      scheduleOnRN(seek, follow(event.x));
    },
  });
  const gesture = useExclusiveGestures(pan, tap);
  const thumbAt = useAnimatedStyle(() => ({ transform: [{ translateX: ratio.value * lane.value }] }));
  // Dolu kısım topuzun ortasında biter.
  const fillAt = useAnimatedStyle(() => ({ transform: [{ translateX: (ratio.value - 1) * lane.value - thumb / 2 }] }));
  const text = [time, styles.time, { color: inline ? t.text.default : t.text.soft }];
  return (
    <GestureHandlerRootView style={inline ? [styles.inline, { gap: t.space.sm }] : styles.root}>
      {inline && (
        <Text style={text} aria-hidden>
          {times[0]}
        </Text>
      )}
      <GestureDetector gesture={gesture}>
        <View
          role="slider"
          accessible
          aria-label={label}
          aria-disabled={!enabled}
          aria-valuemin={0}
          aria-valuemax={Math.round(max)}
          aria-valuenow={Math.round(shown)}
          aria-valuetext={enabled ? describe(...times) : times[0]}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={({ nativeEvent }) => enabled && onSeek(clampNumber(known + (nativeEvent.actionName === 'increment' ? STEP : -STEP), { min: 0, max }))}
          onLayout={({ nativeEvent }) => lane.set(Math.max(0, nativeEvent.layout.width - thumb))}
          style={[styles.lane, inline && styles.grow, { height: touch }]}
        >
          <View style={[styles.track, { height: track, borderRadius: t.radius.full, backgroundColor: empty }]}>
            <Animated.View style={[styles.fill, { backgroundColor: full }, fillAt]} />
          </View>
          <Animated.View style={[styles.rail, thumbAt]}>
            <Animated.View
              style={[
                { width: thumb, height: thumb, borderRadius: t.radius.full, backgroundColor: enabled ? full : empty, transform: [{ scale: dragging ? t.scale.lifted : 1 }] },
                transition(t.motion.pressOut, 'transform'),
              ]}
            />
          </Animated.View>
        </View>
      </GestureDetector>
      {inline ? (
        enabled && (
          <Text style={text} aria-hidden>
            {times[1]}
          </Text>
        )
      ) : (
        <View style={styles.times} aria-hidden>
          <Text style={text}>{times[0]}</Text>
          {enabled && <Text style={text}>{times[1]}</Text>}
        </View>
      )}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  // `flex: 0` tek başına tarayıcı önizlemesinde boyu sıfıra indirir: ızgarada butonlar saatlerin üstüne biner.
  root: { flex: 0, flexBasis: 'auto', minWidth: 0 },
  inline: { flex: 1, flexDirection: 'row', alignItems: 'center', minWidth: 0 },
  grow: { flex: 1 },
  lane: { justifyContent: 'center' },
  track: { overflow: 'hidden' },
  fill: { height: '100%' },
  rail: { position: 'absolute', left: 0, pointerEvents: 'none' },
  times: { flexDirection: 'row', justifyContent: 'space-between' },
  time: { fontVariant: ['tabular-nums'] },
});
