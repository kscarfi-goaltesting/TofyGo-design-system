import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { waveformShapes, type WaveformProps as CoreWaveformProps } from '@ds/core';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { useFitItem } from '../internal/container.tsx';
import { useInk } from '../internal/ink.ts';
import { useLevel } from '../internal/level.ts';
import { animate, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface WaveformProps extends CoreWaveformProps, NativeProps {}

type Part = 'top' | 'body' | 'bottom';
const parts: readonly Part[] = ['top', 'body', 'bottom'];

/** Parçanın uzama payına göre yeri: gövde ölçeklenir, uçlar ona eşlik eder. Tek parça ölçeklenseydi uçlar ezilirdi. */
const pose = (part: Part, grown: number, reach: number) => {
  'worklet';
  return part === 'body' ? { transform: [{ scaleY: grown }] } : { transform: [{ translateY: grown * reach * (part === 'top' ? -1 : 1) }] };
};

/** Gidip gelen çubuk. Süresi web'deki bir gidişin iki katıdır: `alternate` burada karelerle yazılır. */
const sway = (part: Part, dip: number, reach: number): Keyframes => ({ '0%': pose(part, 1, reach), '50%': pose(part, dip, reach), '100%': pose(part, 1, reach) });
const settle = (part: Part, from: number, reach: number): Keyframes => ({ from: pose(part, from, reach), to: pose(part, 1, reach) });

export function Waveform({ state = 'idle', level = 0, progress, size = 'md', tone, testID, style, ref }: WaveformProps) {
  const t = useTokens();
  const token = t.waveform;
  const ink = useInk();
  const fitItem = useFitItem(false);
  const reduced = useReducedMotion();
  const listening = state === 'listening' && !reduced;
  const shown = useLevel(listening ? level : 1, listening && level !== 0 ? t.motion.state : t.motion.place);
  // Çalma bitince çubuklar oldukları yerde kesilmez, yerlerine oturur.
  const [played, setPlayed] = useState(false);
  if (state === 'playing' && !played) setPlayed(true);
  const bars = waveformShapes[size];
  const full = tone === 'inherit' ? ink : token.full;
  return (
    <View ref={ref} testID={testID} aria-hidden style={[fitItem, styles.root, { height: token.height[size], gap: token.gap[size] }, style]}>
      {bars.map((share, index) => (
        <Bar
          key={index}
          height={share * token.height[size]}
          width={token.bar[size]}
          gain={2 - share}
          index={index}
          color={progress !== undefined && (index + 0.5) / bars.length > progress ? token.empty : full}
          level={shown}
          // Azaltılmış harekette çubuklar tam boyda durur: kareler atlanınca uçlar gövdenin içinde kalırdı.
          motion={reduced ? undefined : state === 'playing' ? 'play' : state === 'idle' && played ? 'settle' : undefined}
        />
      ))}
    </View>
  );
}

interface BarProps {
  height: number;
  width: number;
  /** Aynı ses kısa çubuğu uzun çubuktan önce doldurur; dalga tek parça kalkıp inmez. */
  gain: number;
  index: number;
  color: string;
  level: SharedValue<number>;
  motion: 'play' | 'settle' | undefined;
}

/** İki yuvarlak uç ve aralarındaki gövde. Sessizlikte üçü üst üste gelir, geriye bir nokta kalır. */
function Bar({ height, width, ...rest }: BarProps) {
  return (
    <View style={[styles.bar, { width, height }]}>
      {parts.map((part) => (
        <Piece key={`${part}-${rest.motion}`} part={part} width={width} reach={(height - width) / 2} {...rest} />
      ))}
    </View>
  );
}

function Piece({ part, width, reach, gain, index, color, level, motion }: Omit<BarProps, 'height'> & { part: Part; reach: number }) {
  const t = useTokens();
  const { icon, place } = t.motion;
  const { dip } = t.waveform;
  const grow = useAnimatedStyle(() => pose(part, Math.min(1, level.value * gain), reach));
  // Her çizimde yeni kare nesnesi hareketi baştan başlatırdı.
  const frames = useMemo(() => (motion === 'play' ? sway(part, dip, reach) : settle(part, t.scale.mark, reach)), [motion, part, dip, reach, t]);
  const box = { width, height: part === 'body' ? 2 * reach : width, borderRadius: part === 'body' ? 0 : t.radius.bar, backgroundColor: color };
  if (!motion) return <Animated.View style={[styles.piece, box, grow]} />;
  return <Animated.View style={[styles.piece, box, motion === 'play' ? animate([frames, { ...icon, duration: icon.duration * 2 }, { loop: true, delay: -index * t.delay.step }]) : animate([frames, place])]} />;
}

const styles = StyleSheet.create({
  root: { flexDirection: 'row', flexShrink: 0, alignItems: 'center', pointerEvents: 'none' },
  bar: { justifyContent: 'center' },
  piece: { position: 'absolute' },
});
