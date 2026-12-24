import { useState } from 'react';
import { StyleSheet, Text as RNText, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { PassportPageTexts, stampSpot, StampTexts, useCityName, useMessages, type PassportPageProps as CorePassportPageProps } from '@tofygo/core';
import { Heading } from '../Heading/Heading.tsx';
import { Stamp } from '../Stamp/Stamp.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Text } from '../Text/Text.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { useUpTo } from '../internal/container.tsx';
import { useMoment } from '../internal/moment.ts';
import { animate, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { fromTokens } from '../internal/styles.ts';

export interface PassportPageProps extends CorePassportPageProps, NativeProps {}

const sink = fromTokens<Keyframes>((t) => ({ '0%': { transform: [{ translateY: t.offset.press }] }, '100%': { transform: [{ translateY: 0 }] } }));

export function PassportPage({ title, stamps, newStamp, onPressStamp, size = 'md', testID, style, ref }: PassportPageProps) {
  const messages = useMessages(PassportPageTexts);
  const stampMessages = useMessages(StampTexts);
  const nameOf = useCityName();
  const t = useTokens();
  const token = t.passportPage;
  const upTo = useUpTo(token.maxWidth);
  const window = useWindowDimensions();
  const padding = t.surface.padding.lg;
  const [measured, setMeasured] = useState<number | null>(null);
  const count = stamps.filter(({ stamped }) => stamped).length;

  // Damga basınca sayfa da onunla iner ve döner. Damga inene kadar sayfa yerindedir.
  const { stampRing } = t.motion;
  const lands = newStamp !== undefined && stamps.some(({ city, stamped }) => stamped && city === newStamp);
  const { playing } = useMoment(lands ? newStamp : null, stampRing.delay + stampRing.duration);

  // Telefonda iki damga yan yana, geniş sayfada sığdığı kadar.
  const width = measured ?? Math.min(window.width, token.maxWidth) - 2 * padding;
  const least = Math.min(token.column[size], (width - token.gap) / 2);
  const columns = Math.max(1, Math.floor((width + token.gap) / (least + token.gap)));
  const cell = Math.floor((width - (columns - 1) * token.gap) / columns);
  const side = Math.min(t.stamp.size[size], cell);
  return (
    <Animated.View ref={ref as never} testID={testID} role="region" aria-label={title} style={[upTo, playing && animate([sink(t), stampRing]), style]}>
      <Surface tone="paper" padding="lg" rounded>
        <View style={{ gap: token.textGap }}>
          <Heading level={2}>{title}</Heading>
          <Text tone="soft">{count === 0 ? messages.empty : messages.count(count)}</Text>
        </View>
        <View role="list" onLayout={({ nativeEvent }) => setMeasured(nativeEvent.layout.width)} style={[styles.stamps, { gap: token.gap, marginTop: token.gap }]}>
          {stamps.map(({ city, stamped, note }, index) => {
            // Elle basılmış gibi: her damga kendi yerinde biraz aşağıda, biraz yanda durur.
            const { drop, shift } = stampSpot(index);
            const label = stamped ? note : nameOf(city);
            const face = (
              <View style={[styles.print, { gap: token.textGap }]}>
                <Stamp city={city} state={stamped ? 'stamped' : 'empty'} size={size} animated={stamped && city === newStamp} />
                {/* Boş yerin adını damganın okunuşu zaten söyler. */}
                {label && (
                  <RNText aria-hidden={!stamped} style={[stamped ? t.type.helper : t.type.helperStrong, styles.label, { color: stamped ? t.text.soft : t.text.default }]}>
                    {label}
                  </RNText>
                )}
              </View>
            );
            return (
              <View key={city} role="listitem" style={{ width: cell, paddingTop: drop * t.stamp.size[size], paddingLeft: (cell - side) * shift }}>
                {stamped && onPressStamp ? (
                  <PressBox onPress={() => onPressStamp(city)} aria-label={[stampMessages.stamped(nameOf(city)), note].filter(Boolean).join(', ')} pressedFill={token.pressed} radius={token.radius} style={{ width: side }}>
                    {face}
                  </PressBox>
                ) : <View style={{ width: side }}>{face}</View>}
              </View>
            );
          })}
        </View>
      </Surface>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  stamps: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start' },
  print: { alignItems: 'center' },
  label: { textAlign: 'center' },
});
