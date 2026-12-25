import { use, useState } from 'react';
import { StyleSheet, Text as RNText, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { PassportPageTexts, stampBox, stampOutline, stampSpot, StampTexts, stampTurn, useCityName, useMessages, usePassportOpening, type PassportPageProps as CorePassportPageProps } from '@ds/core';
import type { TypeStyle } from '@ds/tokens/native';
import { Heading } from '../Heading/Heading.tsx';
import { Stamp } from '../Stamp/Stamp.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Text } from '../Text/Text.tsx';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { RowContext, useAtLeast, useUpTo } from '../internal/container.tsx';
import { usePlaying } from '../internal/playing.ts';
import { animate, fade, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { fromTokens } from '../internal/styles.ts';
import { SurfaceContext } from '../internal/surface.ts';
import { useWholeWords } from '../internal/whole-words.ts';

export interface PassportPageProps extends CorePassportPageProps, NativeProps {}

const sink = fromTokens<Keyframes>((t) => ({ '0%': { transform: [{ translateY: t.offset.press }] }, '100%': { transform: [{ translateY: 0 }] } }));

export function PassportPage({ title, stamps, newStamp, onPressStamp, size = 'lg', testID, style, ref }: PassportPageProps) {
  const messages = useMessages(PassportPageTexts);
  const t = useTokens();
  const token = t.passportPage;
  const upTo = useUpTo(token.maxWidth);
  // Kâğıt ekranın içindeki sayfa kart değildir, iç boşluğu yoktur.
  const padding = use(SurfaceContext) === 'record' ? 0 : t.surface.padding.lg;
  const count = stamps.filter(({ stamped }) => stamped).length;
  // Yeni damga sayfa yatışınca iner; o ana dek yeri boştur.
  const settled = usePassportOpening(useReducedMotion());

  // Damga basınca sayfa da onunla iner ve döner. Damga inene kadar sayfa yerindedir.
  const { stampRing } = t.motion;
  const lands = settled && newStamp !== undefined && stamps.some(({ city, stamped }) => stamped && city === newStamp);
  const { playing } = usePlaying(lands ? newStamp : null, stampRing.delay + stampRing.duration);
  return (
    <Animated.View ref={ref as never} testID={testID} role="region" aria-label={title} style={[upTo, playing && animate([sink(t), stampRing]), style]}>
      <RowContext value={false}>
        <Surface tone="record" padding="lg" rounded>
          {/* Sayfanın adı solda, damga sayısı sağda. Sığmazsa sayı alta iner. */}
          <View style={[styles.head, { gap: token.headGap }]}>
            <Heading level={2} style={styles.within}>
              {title}
            </Heading>
            <Text tone="soft" style={styles.within}>{count === 0 ? messages.empty : messages.count(count)}</Text>
          </View>
          <Stamps stamps={stamps} newStamp={newStamp} onPressStamp={onPressStamp} size={size} settled={settled} landing={playing} room={2 * padding} />
        </Surface>
      </RowContext>
    </Animated.View>
  );
}

type StampsProps = Pick<CorePassportPageProps, 'stamps' | 'newStamp' | 'onPressStamp'> & { size: 'md' | 'lg'; settled: boolean; landing: boolean; room: number };

/** Ayrı parçadır, çünkü damganın boyunu en yakın kap, yani sayfanın kendisi belirler. */
function Stamps({ stamps, newStamp, onPressStamp, size, settled, landing, room }: StampsProps) {
  const stampMessages = useMessages(StampTexts);
  const nameOf = useCityName();
  const t = useTokens();
  const token = t.passportPage;
  const window = useWindowDimensions();
  const [measured, setMeasured] = useState<number | null>(null);
  // Sayfa genişledikçe damga da büyür: geniş ekranın yarısı boş kalmaz.
  const [isWide, isWidest] = [useAtLeast('md'), useAtLeast('lg')];
  // Dört damgaya kadar sayfa tablette de dolar: damgalar ikişer durur ve büyür.
  const pairs = size === 'lg' && stamps.length <= 4 && isWide && !isWidest;
  const step = isWidest || pairs ? 'xl' : isWide ? 'lg' : size;
  // İkişer duran sayfada basamak yarıya iner: satırların arası açılıp altındakini ekranın dışına itmez.
  const fall = token.drop[isWide && !pairs ? 'wide' : 'narrow'] * t.stamp.size[step];

  const gap = token.gap[pairs ? 'lg' : step];
  // Telefonda iki damga yan yana, geniş sayfada sığdığı kadar.
  const width = measured ?? Math.min(window.width, token.maxWidth) - room;
  const least = pairs ? (width - gap) / 2 : Math.min(token.column[step], (width - gap) / 2);
  const columns = Math.max(1, Math.floor((width + gap) / (least + gap)));
  const cell = Math.floor((width - (columns - 1) * gap) / columns);
  // Kendi yerini tam doldurmaz: kayacak pay kalır.
  const side = Math.min(t.stamp.size[step], cell * token.fill);
  return (
    <View role="list" onLayout={({ nativeEvent }) => setMeasured(nativeEvent.layout.width)} style={[styles.stamps, { columnGap: gap, rowGap: token.rowGap, marginTop: token.rowGap }]}>
      {stamps.map(({ city, stamped, note }, index) => {
        // Elle basılmış gibi: her damga kendi yerinde biraz aşağıda, biraz yanda durur.
        const { drop, shift } = stampSpot(index);
        const isNew = stamped && city === newStamp;
        const printed = stamped && (settled || !isNew);
        const face = (
          <View style={[styles.print, { gap: token.textGap[step] }]}>
            <View style={styles.stamp}>
              {/* Son damganın mürekkebi daha kurumamıştır: çevresinde bir halka kalır. Damga inince belirir. */}
              {isNew && printed && (
                <Animated.View aria-hidden style={[StyleSheet.absoluteFill, { transform: [{ rotate: `${stampTurn(city) * t.tilt.stamp}deg` }] }, landing && animate([fade, t.motion.stampRing])]}>
                  <Svg width="100%" height="100%" viewBox={`0 0 ${stampBox} ${stampBox}`} style={styles.over}>
                    <Path d={stampOutline} fill="none" stroke={token.new} strokeWidth={token.newRing} />
                  </Svg>
                </Animated.View>
              )}
              <Stamp city={city} state={printed ? 'stamped' : 'empty'} size={step} animated={isNew} />
            </View>
            <View style={styles.label}>
              <Name type={token.name[step]}>{nameOf(city)}</Name>
              {stamped && note && <RNText style={[token.note[step], styles.text, { color: t.text.soft }]}>{note}</RNText>}
            </View>
          </View>
        );
        return (
          <View key={city} role="listitem" style={{ width: cell, paddingTop: drop * fall, paddingLeft: (cell - side) * shift }}>
            {stamped && onPressStamp ? (
              <PressBox onPress={() => onPressStamp(city)} aria-label={note ? `${nameOf(city)}, ${note}` : stampMessages.stamped(nameOf(city))} pressedFill={token.pressed} radius={token.radius} style={{ width: side }}>
                {face}
              </PressBox>
            ) : <View style={{ width: side }}>{face}</View>}
          </View>
        );
      })}
    </View>
  );
}

/** Şehrin adını damganın okunuşu zaten söyler. Sondaki boşluk adı günden ayırır: ikisi tek yazı sayılınca bitişmez. */
function Name({ type: given, children }: { type: TypeStyle; children: string }) {
  const t = useTokens();
  const { type, onTextLayout } = useWholeWords(children, given);
  return (
    <RNText aria-hidden onTextLayout={onTextLayout} style={[type, styles.text, { color: t.text.default }]}>
      {`${children} `}
    </RNText>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between' },
  within: { maxWidth: '100%' },
  stamps: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start' },
  print: { alignItems: 'center' },
  stamp: { width: '100%', alignItems: 'center' },
  over: { overflow: 'visible' },
  // Büyük yazıda ad ve tarih damgadan biraz geniş olabilir: “Istanbul” bölünmez, “24 May” iki satıra düşmez. `maxWidth` yetmez:
  // Yoga yazıyı kabın eninde ölçer, sınır onu genişletmez.
  label: { width: '130%' },
  text: { textAlign: 'center' },
});
