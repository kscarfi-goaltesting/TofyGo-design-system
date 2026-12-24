import { useEffect, useEffectEvent, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { formatNumber, InkCounterTexts, useInkCounter, useLocale, useMessages, type InkCounterProps as CoreInkCounterProps } from '@tofygo/core';
import { InkIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useEffects, useTokens } from '../TofyProvider/context.ts';
import { announce } from '../internal/announce.ts';
import { animate, curve, fade, rise, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { fromTokens } from '../internal/styles.ts';

export interface InkCounterProps extends CoreInkCounterProps, NativeProps {}

/** Damla yukarıdan sayaca düşer ve yayılır. Kareler `InkCounter.css` ile aynıdır. */
const drop = fromTokens<Keyframes>((t) => ({
  '0%': { transform: [{ translateY: -t.offset.enter }, { scaleX: t.scale.lifted }, { scaleY: t.scale.lifted }], animationTimingFunction: curve(t.ease.press) },
  '40%': { transform: [{ translateY: 0 }, { scaleX: t.scale.lifted }, { scaleY: t.scale.rest }], animationTimingFunction: curve(t.ease.settle) },
  '100%': { transform: [{ translateY: 0 }, { scaleX: 1 }, { scaleY: 1 }] },
}));
const lift = fromTokens((t) => rise(t.offset.enter));

export function InkCounter({ value: given, size = 'md', testID, style, ref }: InkCounterProps) {
  const messages = useMessages(InkCounterTexts);
  const { locale } = useLocale();
  const effects = useEffects();
  const t = useTokens();
  const token = t.inkCounter;
  const { value, news } = useInkCounter({ value: given });
  const [first] = useState(value);
  const grew = value > first;
  const land = useEffectEvent(() => {
    effects.sound('ink');
    effects.haptic('stamp');
  });
  useEffect(() => {
    if (grew) land();
  }, [grew, value]);
  // Art arda gelen damlalar tek cümlede toplanır.
  const heard = news && messages.gained(news.gained, news.total);
  useEffect(() => {
    if (heard) announce(heard);
  }, [heard]);
  return (
    <View ref={ref} testID={testID} accessible role="img" aria-label={messages.value(value)} style={[styles.row, { gap: token.gap[size] }, style]}>
      {/* Her yeni sayı yeni bir damladır: `key` hareketi baştan oynatır. */}
      <Animated.View key={`drop-${value}`} style={[styles.drop, grew && animate([drop(t), t.motion.icon], [fade, t.motion.fade])]}>
        <Icon icon={InkIcon} size={size} />
      </Animated.View>
      <Animated.View key={`value-${value}`} style={grew && animate([lift(t), t.motion.place], [fade, t.motion.fade])}>
        <Text style={[token.type[size], styles.value, { color: token.text }]}>{formatNumber(value, locale)}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  drop: { transformOrigin: '50% 100%' },
  value: { fontVariant: ['tabular-nums'] },
});
