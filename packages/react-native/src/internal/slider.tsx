import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GestureDetector, GestureHandlerRootView, useExclusiveGestures, usePanGesture, useTapGesture } from 'react-native-gesture-handler';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { sliderJump, sliderNotches, sliderRatio, sliderValue, useSliderMoves, useMoment, type SliderLimits, type SliderSize } from '@ds/core';
import type { Motion } from '@ds/tokens/native';
import { useTokens } from '../AppProvider/context.ts';
import { useWideItem } from './container.tsx';
import { transition } from './motion.ts';
import type { NativeProps } from './native-props.ts';

/** Parmak yana bu kadar kayınca sürükleme başlar; aşağı bu kadar kayarsa ekranın kendisi kayar. */
const START = 4;
const GIVE_UP = 12;

export interface SliderBoxProps extends NativeProps {
  label: string;
  /** İki topuzun adları: "From", "To". Tek topuz adını kutudan alır. */
  names?: readonly [string, string] | undefined;
  values: readonly number[];
  onChange: (values: readonly number[]) => void;
  onChangeEnd: (values: readonly number[]) => void;
  limits: SliderLimits;
  format: (value: number) => string;
  /** Sağ üstte yazan değer. */
  text: string;
  size: SliderSize;
  disabled: boolean;
  testID?: string | undefined;
}

/**
 * Slider ve RangeSlider'ın şeridi. Topuz parmağı arayüz iş parçacığında izler, bırakınca en yakın adıma oturur.
 * Bileşen yalnızca adım değişince yenilenir.
 */
export function SliderBox({ label, names, values, onChange, onChangeEnd, limits, format, text, size, disabled, testID, style, ref }: SliderBoxProps) {
  const t = useTokens();
  const moment = useMoment();
  const wideItem = useWideItem();
  const token = t.slider;
  const thumb = token.thumb[size];
  const pair = values.length > 1;
  const moves = useSliderMoves({ values, onChange, onChangeEnd, limits });
  const notches = sliderNotches(limits);
  const at = values.map((value) => sliderRatio(value, limits));
  const first = pair ? at[0]! : 0;
  const last = at.at(-1)!;

  const [held, setHeld] = useState<number | null>(null);
  const lane = useSharedValue(0);
  const start = useSharedValue(first);
  const end = useSharedValue(last);
  /** Tutulan topuz ve parmağın onun ortasına uzaklığı. */
  const picked = useSharedValue(0);
  const offset = useSharedValue(0);
  /** Parmağın ilk değdiği yer. Sürükleme başlarken `translationX` sıfırlanır, yön ondan okunmaz. */
  const down = useSharedValue(0);

  // Bırakınca `settle` ile adıma oturur; değer başka yoldan değiştiyse kayarak gider.
  const settling = useRef(false);
  useEffect(() => {
    if (held !== null) return;
    const motion = settling.current ? t.motion.place : t.motion.slide;
    settling.current = false;
    start.set(withMotion(first, motion));
    end.set(withMotion(last, motion));
  }, [held, first, last, start, end, t]);

  const move = (index: number, ratio: number) => {
    // Az adımlı kaydırıcıda her adım elde hissedilir.
    if (moves.move(index, sliderValue(ratio, limits)) && notches.length > 0) moment('step');
  };
  const release = (canceled: boolean) => {
    if (canceled) moves.cancel();
    else if (moves.settle()) moment('select');
    settling.current = true;
    setHeld(null);
  };

  const steps = Math.max(1, (limits.max - limits.min) / (limits.step ?? 1));
  const reach = t.size.touch / 2;
  const center = (x: number) => {
    'worklet';
    return x - thumb / 2;
  };
  /** Basılan yere yakın topuzu tutar. Üst üste duran topuzlardan çekilen yöndeki gider. */
  const pick = (x: number, toward: number) => {
    'worklet';
    const [a, b] = [start.value * lane.value, end.value * lane.value];
    const spot = center(x);
    const toFirst = pair && (a === b ? (Math.abs(spot - a) <= reach ? toward < 0 : spot < a) : Math.abs(spot - a) <= Math.abs(spot - b));
    const away = spot - (toFirst ? a : b);
    picked.value = toFirst ? 0 : values.length - 1;
    offset.value = Math.abs(away) <= reach ? away : 0;
    scheduleOnRN(setHeld, picked.value);
  };
  const follow = (x: number) => {
    'worklet';
    if (lane.value <= 0) return;
    const isFirst = pair && picked.value === 0;
    const own = isFirst ? start : end;
    const before = Math.round(own.value * steps);
    own.value = Math.min(isFirst ? end.value : 1, Math.max(pair && !isFirst ? start.value : 0, (center(x) - offset.value) / lane.value));
    if (Math.round(own.value * steps) !== before) scheduleOnRN(move, picked.value, own.value);
  };
  const pan = usePanGesture({
    enabled: !disabled,
    testID: 'slider-drag',
    activeOffsetX: [-START, START],
    failOffsetY: [-GIVE_UP, GIVE_UP],
    onBegin: (event) => {
      'worklet';
      down.value = event.x;
    },
    onActivate: (event) => {
      'worklet';
      pick(down.value, event.x - down.value);
      follow(event.x);
    },
    onUpdate: (event) => {
      'worklet';
      follow(event.x);
    },
    onDeactivate: (event) => {
      'worklet';
      scheduleOnRN(release, event.canceled);
    },
  });
  const tap = useTapGesture({
    enabled: !disabled,
    testID: 'slider-tap',
    onActivate: (event) => {
      'worklet';
      pick(event.x, 0);
      follow(event.x);
      scheduleOnRN(release, false);
    },
  });
  const gesture = useExclusiveGestures(pan, tap);

  const state = disabled ? 'disabled' : 'default';
  // Dolu kısım son topuzun ortasında biter. İki topuzlu şeritte ilk topuzdan başlayan bir pencerenin içinde kayar; pencere öncesini keser.
  const windowAt = useAnimatedStyle(() => ({ transform: [{ translateX: start.value * lane.value + thumb / 2 }] }));
  const fillAt = useAnimatedStyle(() => ({ transform: [{ translateX: pair ? (end.value - start.value - 1) * lane.value - thumb : (end.value - 1) * lane.value - thumb / 2 }] }));
  const fill = <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: token.full[state] }, fillAt]} />;
  const height = token.height[size];
  const track = token.track[size];
  const ink = disabled ? token.text.disabled : token.text.label;
  const jump = sliderJump(limits);
  return (
    <View ref={ref} testID={testID} style={[wideItem, { gap: token.gap }, style]}>
      {/* Tek topuzun adı ve değeri topuzda okunur; aralığın adı burada bir kez okunur. */}
      <View style={[styles.head, { columnGap: t.space.sm }]} aria-hidden={!pair}>
        <Text style={[token.label, styles.label, { color: ink }]}>{label}</Text>
        <Text style={[token.value, styles.value, { color: disabled ? ink : token.text.value }]} aria-hidden>
          {text}
        </Text>
      </View>
      <GestureHandlerRootView style={styles.root}>
        <GestureDetector gesture={gesture}>
          <View testID={testID && `${testID}-lane`} onLayout={({ nativeEvent }) => lane.set(Math.max(0, nativeEvent.layout.width - thumb))} hitSlop={{ top: (t.size.touch - height) / 2, bottom: (t.size.touch - height) / 2 }} style={[styles.lane, { height }]}>
            <View style={[styles.track, { height: track, borderRadius: t.radius.full, backgroundColor: token.empty[state] }]}>
              {pair ? <Animated.View style={[StyleSheet.absoluteFill, styles.track, windowAt]}>{fill}</Animated.View> : fill}
            </View>
            {notches.length > 0 && (
              <View style={[styles.notches, { left: thumb / 2, right: thumb / 2 }]}>
                {notches.map((ratio) => (
                  <View key={ratio} style={[styles.notch, { left: `${ratio * 100}%`, width: token.notch.size, height: token.notch.size, marginLeft: -token.notch.size / 2, borderRadius: t.radius.full, backgroundColor: disabled ? token.notch.disabled : ratio >= first && ratio <= last ? token.notch.full : token.notch.empty }]} />
                ))}
              </View>
            )}
            {values.map((value, index) => (
              <Thumb
                // Topuzların sayısı ve sırası değişmez.
                key={index}
                ratio={pair && index === 0 ? start : end}
                lane={lane}
                size={size}
                held={held === index}
                disabled={disabled}
                label={names ? `${label}, ${names[index]}` : label}
                value={value}
                text={format(value)}
                min={values[index - 1] ?? limits.min}
                max={values[index + 1] ?? limits.max}
                onStep={(direction) => {
                  moves.move(index, value + direction * jump);
                  if (moves.settle()) moment('select');
                }}
              />
            ))}
          </View>
        </GestureDetector>
      </GestureHandlerRootView>
    </View>
  );
}

const withMotion = (to: number, { duration, easing }: Motion) => withTiming(to, { duration, easing: Easing.bezier(...easing) });

interface ThumbProps {
  ratio: SharedValue<number>;
  lane: SharedValue<number>;
  size: SliderSize;
  held: boolean;
  disabled: boolean;
  label: string;
  value: number;
  text: string;
  min: number;
  max: number;
  /** Ekran okuyucunun yukarı ve aşağı kaydırması. */
  onStep: (direction: 1 | -1) => void;
}

function Thumb({ ratio, lane, size, held, disabled, label, value, text, min, max, onStep }: ThumbProps) {
  const t = useTokens();
  const token = t.slider;
  const width = token.thumb[size];
  const { touch } = t.size;
  const place = useAnimatedStyle(() => ({ transform: [{ translateX: ratio.value * lane.value }] }));
  // Okuyucunun gördüğü kutu 48 px'tir, topuzu hep içine alır ve uçlarda şeridin dışına çıkmaz.
  const reach = useAnimatedStyle(() => ({ transform: [{ translateX: ratio.value * Math.max(0, lane.value + width - touch) }] }));
  return (
    <>
      <Animated.View
        role="slider"
        accessible
        aria-label={label}
        aria-disabled={disabled}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={text}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={({ nativeEvent }) => disabled || onStep(nativeEvent.actionName === 'increment' ? 1 : -1)}
        style={[styles.rail, { width: touch, height: touch }, reach]}
      />
      <Animated.View style={[styles.rail, held && styles.front, place]} aria-hidden>
        <Animated.View
          style={[
            {
              width,
              height: width,
              borderRadius: t.radius.full,
              borderWidth: token.line,
              borderColor: disabled ? token.border.disabled : held ? token.border.pressed : token.border.default,
              backgroundColor: disabled ? token.knob.disabled : token.knob.default,
              transform: [{ scale: held ? t.scale.lifted : 1 }],
            },
            transition(held ? t.motion.pressIn : t.motion.pressOut, 'transform'),
          ]}
        />
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  // Kök görünüm kendiliğinden bütün ekranı kaplar; burada içeriği kadardır.
  // `flex: 0` tek başına tarayıcı önizlemesinde boyu sıfıra indirir.
  root: { flex: 0, flexBasis: 'auto' },
  head: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between' },
  label: { flexShrink: 1 },
  value: { fontVariant: ['tabular-nums'] },
  lane: { justifyContent: 'center' },
  track: { overflow: 'hidden' },
  notches: { position: 'absolute', height: 0, justifyContent: 'center', pointerEvents: 'none' },
  notch: { position: 'absolute' },
  rail: { position: 'absolute', left: 0, pointerEvents: 'none' },
  front: { zIndex: 1 },
});
