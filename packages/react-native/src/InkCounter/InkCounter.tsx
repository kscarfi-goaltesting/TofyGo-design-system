import { useEffect, useEffectEvent, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { formatNumber, InkCounterTexts, useInkCounter, useLocale, useMessages, useMoment, type InkCounterProps as CoreInkCounterProps } from '@ds/core';
import { InkIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { announce } from '../internal/announce.ts';
import { animate, curve, fade, fadeOut, rise, type Keyframes } from '../internal/motion.ts';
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
/** Eski sayı yukarı kayıp söner, yenisi onun yerine gelir. */
const away = fromTokens<Keyframes>((t) => ({ from: { transform: [{ translateY: 0 }] }, to: { transform: [{ translateY: -t.offset.enter }] } }));

export function InkCounter({ value: given, size = 'md', testID, style, ref }: InkCounterProps) {
  const messages = useMessages(InkCounterTexts);
  const { locale } = useLocale();
  const moment = useMoment();
  const t = useTokens();
  const token = t.inkCounter;
  const { value, news } = useInkCounter({ value: given });
  const [{ now, last }, setShown] = useState<{ now: number; last?: number }>({ now: value });
  if (now !== value) setShown({ now: value, last: now });
  const grew = last !== undefined;
  const land = useEffectEvent(() => {
    moment('ink');
  });
  useEffect(() => {
    if (grew) land();
  }, [grew, value]);
  // Art arda gelen damlalar tek cümlede toplanır.
  const heard = news && messages.gained(news.gained, news.total);
  useEffect(() => {
    if (heard) announce(heard);
  }, [heard]);
  const digits = (shown: number) => <Text style={[token.type[size], styles.value, { color: token.text }]}>{formatNumber(shown, locale)}</Text>;
  return (
    <View ref={ref} testID={testID} accessible role="img" aria-label={messages.value(value)} style={[styles.row, { gap: token.gap[size] }, style]}>
      {/* Her yeni sayı yeni bir damladır: `key` hareketi baştan oynatır. */}
      <Animated.View key={`drop-${value}`} style={[styles.drop, grew && animate([drop(t), t.motion.icon], [fade, t.motion.fade])]}>
        <Icon icon={InkIcon} size={size} />
      </Animated.View>
      <Animated.View key={`value-${value}`} style={grew && animate([lift(t), t.motion.place], [fade, t.motion.fade])}>
        {digits(value)}
      </Animated.View>
      {/* Eskisi yenisi gelirken söner, sayaç hiç boş kalmaz. Yer tutmaz: sayacın eni yeni sayınındır. */}
      {grew && (
        <Animated.View key={`last-${last}`} aria-hidden style={[styles.row, styles.last, { gap: token.gap[size] }, animate([fadeOut, t.motion.fade])]}>
          <Icon icon={InkIcon} size={size} />
          <Animated.View style={animate([away(t), t.motion.place])}>{digits(last)}</Animated.View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  last: { position: 'absolute', top: 0, start: 0, opacity: 0 },
  drop: { transformOrigin: '50% 100%' },
  value: { fontVariant: ['tabular-nums'] },
});
