import { useEffect, useEffectEvent, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { printedStampSources, stampSources } from '@ds/art/native';
import { stampBox, stampOutline, StampTexts, stampTurn, useCityName, useMessages, type StampProps as CoreStampProps } from '@ds/core';
import { useEffects, useTokens } from '../AppProvider/context.ts';
import { announce } from '../internal/announce.ts';
import { useMoment } from '../internal/moment.ts';
import { animate, fade, fadeOut, settleFrom, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemPrint } from '../internal/emblem.tsx';
import { fromTokens } from '../internal/styles.ts';

export interface StampProps extends CoreStampProps, NativeProps {}

const press = fromTokens((t) => settleFrom(t.scale.stamp));
const ring = fromTokens<Keyframes>((t) => ({
  '0%': { opacity: 0, transform: [{ scale: t.scale.pressed }] },
  '15%': { opacity: 1 },
  '100%': { opacity: 0, transform: [{ scale: t.scale.stamp }] },
}));
const viewBox = `0 0 ${stampBox} ${stampBox}`;

export function Stamp({ city, state = 'stamped', tilt, size = 'md', animated, decorative, testID, style, ref }: StampProps) {
  const messages = useMessages(StampTexts);
  const effects = useEffects();
  const t = useTokens();
  const token = t.stamp;
  const name = useCityName()(city);
  const stamped = state === 'stamped';
  const { stampPress, stampRing } = t.motion;
  const { playing } = useMoment(animated && stamped ? city : null, stampRing.delay + stampRing.duration + t.motion.fade.duration);

  const land = useEffectEvent(() => {
    effects.sound('stamp');
    effects.haptic('stamp');
    announce(messages.pressed(name));
  });
  const landsAt = stampPress.delay + stampPress.duration;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(land, landsAt);
    return () => clearTimeout(timer);
  }, [playing, landsAt]);

  const side = token.size[size];
  // Dar kapta damga boyundan küçük durur; içindeki amblem ve çizgi görünen boya göre çizilir.
  const [seen, setSeen] = useState(side);
  const drawn = Math.min(seen, side);
  // Çizgi ve kesik çizimin biriminde yazılır: ekranda her boyda aynı kalınlıkta görünür.
  const unit = stampBox / drawn;
  return (
    <View
      ref={ref}
      testID={testID}
      onLayout={stamped ? undefined : ({ nativeEvent: { layout } }) => setSeen(layout.width || side)}
      style={[{ width: side, maxWidth: '100%' }, style]}
    >
      <View
        style={[styles.square, { transform: [{ rotate: `${stampTurn(city, tilt) * t.tilt.stamp}deg` }] }]}
        {...(decorative ? { 'aria-hidden': true } : { role: 'img', accessible: true, 'aria-label': stamped ? messages.stamped(name) : messages.empty(name) })}
      >
        {(!stamped || playing) && (
          // Damga inerken boş yer altında silinir, kesik çizgi kenardan taşmaz.
          <Animated.View style={[StyleSheet.absoluteFill, styles.center, playing && animate([fadeOut, stampPress])]}>
            <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" viewBox={viewBox}>
              <Path d={stampOutline} fill="none" stroke={token.border} strokeWidth={token.line[size] * unit} strokeDasharray={[token.dash * unit, token.dashGap * unit]} />
            </Svg>
            <EmblemPrint size={drawn * 0.4} color={token.emblem} />
          </Animated.View>
        )}
        {playing && (
          <Animated.View style={[StyleSheet.absoluteFill, { opacity: t.opacity.hidden }, animate([ring(t), stampRing])]}>
            <Svg width="100%" height="100%" viewBox={viewBox} style={styles.over}>
              <Path d={stampOutline} fill="none" stroke={token.ink} strokeWidth={token.ring} />
            </Svg>
          </Animated.View>
        )}
        {stamped && (
          <Animated.View style={[StyleSheet.absoluteFill, playing && animate([press(t), stampPress], [fade, t.motion.fade])]}>
            <Image source={(size === 'xl' ? printedStampSources : stampSources)[city] as never} style={styles.fill} resizeMode="contain" accessible={false} />
          </Animated.View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Oran içteki kutudadır: dıştakinde dursaydı Yoga boyu, dar kapta daralmadan önceki genişlikten hesaplardı.
  square: { width: '100%', aspectRatio: 1 },
  over: { overflow: 'visible' },
  center: { alignItems: 'center', justifyContent: 'center' },
  fill: { width: '100%', height: '100%' },
});
