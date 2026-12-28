import type { ReactNode } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { wordSources } from '@ds/art/native';
import { GameCardTexts, longestWord, titleLetterWidth, useMessages, type GameCardProps as CoreGameCardProps } from '@ds/core';
import type { Tokens } from '@ds/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden.tsx';
import { useUpTo } from '../internal/container.tsx';
import { useDisplayType } from '../internal/font-line.ts';
import { Lit, useLitTokens } from '../internal/lit.tsx';
import { animate, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { StampShape } from '../internal/stamp-shape.tsx';
import { fromTokens } from '../internal/styles.ts';
import { useTextScale } from '../internal/text-scale.ts';
import { useWholeWords } from '../internal/whole-words.ts';
import { FaceBadge } from '../internal/word-face.tsx';

export interface GameCardProps extends CoreGameCardProps, NativeProps {}

/** Kart inerken çizim bir an geride kalır, sonra yerine oturur. İki kare dizisi sırayla kullanılır: çizim yeniden yüklenmeden hareket baştan başlar. */
const lagAt = (peak: `${number}%`) => fromTokens((t: Tokens): Keyframes => ({ '0%': { transform: [{ translateY: 0 }] }, [peak]: { transform: [{ translateY: -t.wordFace.lift }] }, '100%': { transform: [{ translateY: 0 }] } }));
const lags = [lagAt('35%'), lagAt('36%')] as const;

/** Geniş kartta ad çizimin yanında en çok dörtte bir küçülür. O da yetmezse çizimin altına iner. */
const BESIDE = 0.75;

/** `href` native'de bir şey yapmaz: geçişi `onPress` yapar. */
export function GameCard({ title, description, icon, word, color = 1, done, onPress, size = 'md', testID, style, ref }: GameCardProps) {
  const messages = useMessages(GameCardTexts);
  // Oyun kartı koyu temada da ışıklıdır; sırası gelmemiş olan sakin kalır.
  const lit = onPress !== undefined;
  const t = useLitTokens(lit);
  const token = t.gameCard;
  const { type, lines } = useWholeWords(title, token.title[size]);
  const titleType = useDisplayType(type);
  const grown = useTextScale(token.title[size].fontSize);
  const upTo = useUpTo(size === 'md' ? token.maxWidth.md * grown : token.maxWidth.lg);
  const large = size === 'lg';
  const side = token.art[size];
  const padding = token.padding[size];
  const ink = t.text.default;
  // İkon da bir damgadır: markanın damga biçiminde, kartın renginin bir ton yanında durur. Kart basılınca zemin de bu tona gelir.
  const near = token.emblem[onPress ? color : 'waiting'];
  const art: ReactNode = word ? (
    <Image source={wordSources[word]} style={{ width: side, height: side }} resizeMode="contain" accessible={false} />
  ) : (
    icon && (
      <View style={styles.tile}>
        <StampShape size={token.tile[size]} color={near} />
        <View style={[StyleSheet.absoluteFill, styles.tile]}>
          <Icon icon={icon} size={large ? 'lg' : 'md'} tone="inherit" />
        </View>
      </View>
    )
  );
  const box = [
    upTo,
    styles.card,
    large && styles.wide,
    {
      gap: token.gap,
      minHeight: token.height[size],
      padding,
      borderRadius: token.radius,
      // Sırası gelmemiş oyun sakin durur: adı ve ne zaman geleceği okunur, çizimi soluktur.
      backgroundColor: onPress ? token.fill[color] : token.fill.waiting,
    },
    style,
  ];
  const inside = (presses: number) => (
    <Lit on={lit}>
      {art && (
        // Geniş kartta ikon da çizimin yerinde ortalanır: alt alta duran kartlarda hepsi aynı eksendedir.
        <Animated.View style={[large && [styles.art, { minWidth: side }], !onPress && { opacity: t.opacity.waiting }, presses > 0 && animate([lags[presses % 2 ? 0 : 1](t), t.motion.place])]}>
          {art}
        </Animated.View>
      )}
      <View style={[styles.text, large && [styles.fill, { flexBasis: BESIDE * longestWord(title) * titleLetterWidth * token.title[size].fontSize * grown }], { gap: token.textGap }]}>
        <Text {...lines} style={[titleType, { color: ink }]}>
          {title}
        </Text>
        {description !== undefined && <Text style={[token.description[size], { color: ink }]}>{description}</Text>}
        {done && <VisuallyHidden>{`(${messages.done})`}</VisuallyHidden>}
      </View>
      <FaceBadge status={done ? 'correct' : null} label={messages.done} />
    </Lit>
  );
  if (!onPress)
    return (
      <View ref={ref} testID={testID} accessible style={box}>
        {inside(0)}
      </View>
    );
  return (
    <PressBox ref={ref} testID={testID} onPress={onPress} pressedFill={near} radius={token.radius} style={box}>
      {inside}
    </PressBox>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: 'flex-start', justifyContent: 'space-between' },
  wide: { flexDirection: 'row-reverse', flexWrap: 'wrap', alignItems: 'center', alignContent: 'stretch' },
  tile: { alignItems: 'center', justifyContent: 'center' },
  art: { alignItems: 'center' },
  // Çizimi olmayan kartta da ad altta durur.
  text: { flexShrink: 1, maxWidth: '100%', marginTop: 'auto' },
  fill: { flexGrow: 999, marginBottom: 'auto' },
});
