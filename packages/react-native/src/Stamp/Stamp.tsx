import { useEffect, useEffectEvent, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Path, Text as SvgText } from 'react-native-svg';
import { printedStampSources, stampSources } from '@ds/art/native';
import { isDrawnCity, stampBox, stampFrame, stampOutline, StampTexts, stampTurn, stampWords, useCityName, useMessages, useMoment, type StampProps as CoreStampProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { announce } from '../internal/announce.ts';
import { usePlaying } from '../internal/playing.ts';
import { animate, fade, fadeOut, settleFrom, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useOrigin } from '../internal/origin.tsx';
import { useMergedRef } from '../internal/refs.ts';
import { fromTokens } from '../internal/styles.ts';

export interface StampProps extends CoreStampProps, NativeProps {}

const press = fromTokens((t) => settleFrom(t.scale.stamp));
const ring = fromTokens<Keyframes>((t) => ({
  '0%': { opacity: 0, transform: [{ scale: t.scale.pressed }] },
  '15%': { opacity: 1 },
  '100%': { opacity: 0, transform: [{ scale: t.scale.stamp }] },
}));
const viewBox = `0 0 ${stampBox} ${stampBox}`;

export function Stamp({ city, state = 'stamped', tilt, ink, size = 'md', animated, decorative, testID, style, ref }: StampProps) {
  const messages = useMessages(StampTexts);
  const moment = useMoment();
  const t = useTokens();
  const token = t.stamp;
  const name = useCityName()(city);
  const stamped = state === 'stamped';
  const { stampPress, stampRing } = t.motion;
  const { playing } = usePlaying(animated && stamped ? city : null, stampRing.delay + stampRing.duration + t.motion.fade.duration);

  const land = useEffectEvent(() => {
    moment('stamp');
    announce(messages.pressed(name));
  });
  const landsAt = stampPress.delay + stampPress.duration;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(land, landsAt);
    return () => clearTimeout(timer);
  }, [playing, landsAt]);

  // Boş yer, damganın çizimi açılana kadar durur: damganın yeri bir an bile boş kalmaz. Baştan basılı duran damga boş yer göstermez.
  // Büyük boyda baskının titrek kenarı ve eksik mürekkebi görünür. Mürekkebi verilen iz bu dokudan başlar, dolusu üstüne iner.
  const isPrinted = ink === undefined ? size === 'xl' : ink < 1;
  const art = `${city}|${isPrinted}`;
  const [waited, setWaited] = useState(false);
  const [opened, setOpened] = useState<string | null>(null);
  if ((!stamped || playing) && !waited) setWaited(true);
  if (!stamped && opened !== null) setOpened(null);

  const side = token.size[size];
  // Kap damgayı küçültür, harita büyütür. Kesik çizgi görünen boya göre çizilir.
  const [drawn, setDrawn] = useState(side);
  // Çizgi ve kesik çizimin biriminde yazılır: ekranda her boyda aynı kalınlıkta görünür.
  const unit = stampBox / drawn;
  return (
    <View
      ref={useMergedRef(ref, useOrigin('stamp').ref)}
      testID={testID}
      onLayout={stamped ? undefined : ({ nativeEvent: { layout } }) => setDrawn(layout.width || side)}
      style={[{ width: side, maxWidth: '100%' }, style]}
    >
      <View
        style={[styles.square, { transform: [{ rotate: `${stampTurn(city, tilt) * t.tilt.stamp}deg` }] }]}
        {...(decorative ? { 'aria-hidden': true } : { role: 'img', accessible: true, 'aria-label': stamped ? messages.stamped(name) : messages.empty(name) })}
      >
        {(!stamped || playing || (waited && isDrawnCity(city) && opened !== art)) && (
          // Damga inerken boş yer altında silinir, kesik çizgi kenardan taşmaz.
          <Animated.View style={[StyleSheet.absoluteFill, playing && animate([fadeOut, stampPress])]}>
            <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" viewBox={viewBox}>
              <Path d={stampOutline} fill="none" stroke={token.border} strokeWidth={token.line[size] * unit} strokeDasharray={[token.dash * unit, token.dashGap * unit]} />
            </Svg>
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
            {isDrawnCity(city) ? (
              <>
                <Image source={(isPrinted ? printedStampSources : stampSources)[city] as never} style={styles.fill} resizeMode="contain" accessible={false} onLoad={() => setOpened(art)} />
                {isPrinted && !!ink && <Image source={stampSources[city] as never} style={[StyleSheet.absoluteFill, styles.fill, { opacity: ink }]} resizeMode="contain" accessible={false} />}
              </>
            ) : (
              <Plain name={name} />
            )}
          </Animated.View>
        )}
      </View>
    </View>
  );
}

/** Markanın çizmediği yer: damganın biçimi durur, içinde adı yazar. */
function Plain({ name }: { name: string }) {
  const t = useTokens();
  const { plain, onPlain, frame } = t.stamp;
  const { size, lines } = stampWords(name);
  const { fontFamily } = t.type.title.narrow;
  return (
    <Svg width="100%" height="100%" viewBox={viewBox}>
      <Path d={stampOutline} fill={plain} />
      <Path d={stampOutline} fill="none" stroke={onPlain} strokeWidth={frame} transform={stampFrame} />
      {lines.map(({ text, y }) => (
        <SvgText key={y} x={stampBox / 2} y={y} fill={onPlain} fontFamily={fontFamily} fontSize={size} textAnchor="middle">
          {text}
        </SvgText>
      ))}
    </Svg>
  );
}

const styles = StyleSheet.create({
  // Oran içteki kutudadır: dıştakinde dursaydı Yoga boyu, dar kapta daralmadan önceki genişlikten hesaplardı.
  square: { width: '100%', aspectRatio: 1 },
  over: { overflow: 'visible' },
  fill: { width: '100%', height: '100%' },
});
