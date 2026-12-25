import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import type { IconProps as CoreIconProps } from '@ds/core';
import { iconEasings, motionFor, type IconData, type IconPath } from '@ds/icons';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { useInk } from '../internal/ink.ts';
import { animate, curve, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface IconProps extends CoreIconProps, NativeProps {}

type Track = NonNullable<ReturnType<typeof motionFor>>['parts'][string][number];

/** İkonun hareketi web ile aynı veriden gelir; burada CSS anahtar karelerine çevrilir. Izgara birimi ekran ölçüsüne döner. */
function framesOf(track: Track, scale: number): Keyframes {
  const frames: Record<string, object> = {};
  for (const { at, value } of track.keyframes) {
    const style = track.property === 'opacity' ? { opacity: value } : { transform: [{ [track.property]: track.property === 'rotate' ? `${value}deg` : track.property.startsWith('translate') ? value * scale : value }] };
    frames[`${at * 100}%`] = { ...style, animationTimingFunction: curve(iconEasings[track.easing]) };
  }
  return frames as Keyframes;
}

export function Icon({ icon, size = 'sm', tone = 'default', label, playing = false, playKey, testID, style, ref }: IconProps) {
  useAdultOnly('danger', tone === 'danger');
  const t = useTokens();
  const ink = useInk();
  const reduced = useReducedMotion();
  const [first] = useState(playKey);
  const px = t.size.icon[size];
  const color = tone === 'inherit' ? ink : tone === 'not-yet' ? t.icon.notYet : t.icon[tone];
  const motion = !reduced && (playing || playKey !== first) ? motionFor(icon) : null;

  const draw = (paths: readonly IconPath[]) => (
    <Svg width={px} height={px} viewBox={`0 0 ${icon.grid} ${icon.grid}`}>
      {paths.map((path, index) => (
        <Path key={index} d={path.d} fill={path.tone === 'reward' ? t.icon.reward : color} fillRule={path.evenOdd ? 'evenodd' : 'nonzero'} clipRule={path.evenOdd ? 'evenodd' : 'nonzero'} />
      ))}
    </Svg>
  );

  return (
    <View ref={ref} testID={testID} style={[{ width: px, height: px }, style]} {...(label ? { role: 'img', 'aria-label': label, accessible: true } : { 'aria-hidden': true })}>
      {motion ? <Moving key={`${playKey}|${playing}`} icon={icon} scale={px / icon.grid} loop={playing} motion={motion} draw={draw} /> : draw(icon.paths)}
    </View>
  );
}

interface MovingProps {
  icon: IconData;
  scale: number;
  loop: boolean;
  motion: NonNullable<ReturnType<typeof motionFor>>;
  draw: (paths: readonly IconPath[]) => React.ReactNode;
}

/** Hareketli parça kendi katmanına alınır; yalnızca katmanın `transform` ve `opacity` değeri değişir. */
function Moving({ icon, scale, loop, motion, draw }: MovingProps) {
  const layers = new Map<string, IconPath[]>();
  for (const path of icon.paths) {
    const part = path.part && motion.parts[path.part] ? path.part : '';
    layers.set(part, [...(layers.get(part) ?? []), path]);
  }
  const wrap = (tracks: readonly Track[], children: React.ReactNode) =>
    tracks.reduceRight<React.ReactNode>(
      (inner, track, index) => (
        <Animated.View
          key={index}
          style={[
            StyleSheet.absoluteFill,
            { transformOrigin: [track.origin[0] * scale, track.origin[1] * scale, 0] },
            animate([framesOf(track, scale), { duration: motion.duration, delay: 0, easing: iconEasings.flow }, { loop }]),
            // Tur bitince ikon web'deki gibi kendi hâline döner. Son karede kalsa menünün oku, menü kapandıktan sonra da yukarı bakardı.
            { animationFillMode: 'none' },
          ]}
        >
          {inner}
        </Animated.View>
      ),
      children,
    );
  return wrap(
    motion.parts.all ?? [],
    [...layers].map(([part, paths]) => (
      <View key={part} style={StyleSheet.absoluteFill}>
        {wrap(part ? motion.parts[part]! : [], draw(paths))}
      </View>
    )),
  );
}
