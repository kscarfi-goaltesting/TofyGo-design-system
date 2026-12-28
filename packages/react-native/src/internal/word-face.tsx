import { use, useState } from 'react';
import { Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { WordName } from '@ds/art';
import { wordSources } from '@ds/art/native';
import { wordScale, type ImageSource } from '@ds/core';
import { CheckIcon, NotYetIcon } from '@ds/icons';
import type { Tokens } from '@ds/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { imageSource } from './image-source.ts';
import { InkContext } from './ink.ts';
import { animate, fade, transition, turn, type Keyframes } from './motion.ts';
import { SettledContext } from './settled.ts';
import { fromTokens } from './styles.ts';
import { textScale, useTextScale } from './text-scale.ts';
import { fitType } from './whole-words.ts';

export type WordFaceSize = 'sm' | 'md' | 'lg';

export interface WordFaceProps {
  text: string;
  word?: WordName | undefined;
  source?: ImageSource | undefined;
  size: WordFaceSize;
  /** Çizimin eni. Verilmezse `size` belirler. */
  art?: number | undefined;
  /** Çizimin altındaki kelime. `false`: yalnızca çizim görünür, kelimenin yeri hazır bekler. Çizimsiz yüzde kelime hep görünür. */
  caption?: boolean | undefined;
  /** Kelime çalıyor: çizim kalkar, susunca yerine basar. */
  speaking?: boolean | undefined;
  /** Kart renksizdir: çizim renkli bir lekenin üstünde durur, krem parçaları silinmez. Renkli kartta gerekmez. */
  spot?: boolean | undefined;
}

/** Kelimenin yüzü: çizim üstte ve büyük, kelime altında. WordCard, MemoryTile, FlashCard ve MatchPair aynı yüzü taşır. */
export function WordFace({ text, word, source, size, art, caption = true, speaking, spot }: WordFaceProps) {
  const t = useTokens();
  const token = t.wordFace;
  const { fontScale } = useWindowDimensions();
  const given = token.type[size];
  const [width, setWidth] = useState(0);
  // Öğretilen kelime ortadan bölünmez: kart en uzun kelimeye dar gelirse yazı o kadar küçülür.
  const type = fitType(given, fontScale, wordScale(text, width, given.fontSize * textScale(given.fontSize, fontScale)));
  const image = source !== undefined ? imageSource(source) : word && wordSources[word];
  const quiet = image !== undefined && !caption;
  const transform = speaking
    ? [{ translateY: -token.lift }, { scale: t.scale.lifted }]
    : [{ translateY: quiet ? (type.lineHeight * textScale(type.lineHeight, fontScale) + token.gap) / 2 : 0 }, { scale: 1 }];
  return (
    <View onLayout={({ nativeEvent: { layout } }) => setWidth(layout.width)} style={[styles.face, { gap: token.gap }]}>
      {image !== undefined && (
        // Ağır kalkar, hızlı basar: çizim adını söylüyor gibi.
        <Animated.View style={[styles.art, { width: art ?? token.art[size] }, spot && source === undefined && { borderRadius: t.radius.full, backgroundColor: t.surface.picture }, { transform }, transition(speaking || quiet ? t.motion.lift : t.motion.pressIn, 'transform')]}>
          <Image source={image} style={styles.fill} resizeMode="contain" fadeDuration={0} accessible={false} />
        </Animated.View>
      )}
      <Animated.View style={[styles.text, { opacity: quiet ? t.opacity.hidden : 1 }, transition(t.motion.fade, 'opacity')]}>
        <Text accessibilityLanguage="en" style={[type, styles.center, { color: t.text.default }]}>
          {text}
        </Text>
      </Animated.View>
    </View>
  );
}

export type FaceStatus = 'selected' | 'correct' | 'not-yet' | 'disabled';
export const faceKey = (status: FaceStatus) => (status === 'not-yet' ? 'notYet' : status);

export interface FaceBadgeProps {
  /** Boşken işaret yoktur. */
  status: FaceStatus | null;
  /** İşaretin sözü. Kart darsa kendiliğinden çekilir ve yalnızca ikon kalır; verilmezse hep ikondur. */
  label?: string | undefined;
  /** İkonsuz işaret: sonuç henüz belli değilse ya da şık daha önce denendiyse. */
  plain?: boolean | undefined;
  /** `sm` harf taşı içindir. */
  size?: 'sm' | 'md' | undefined;
  delay?: number | undefined;
}

/** En uzun söz ("Henüz değil") ikonuyla birlikte bu kadar harf boyu ister. Kart daha darsa söz çekilir. */
const WORD_ROOM = 9.5;

/** İşaretin basılışı: eğik gelir, düz oturur. */
export const stampIn = fromTokens((t: Tokens): Keyframes => ({ from: { transform: [{ rotate: `${-t.tilt.mark}deg` }, { scale: t.scale.mark }] }, to: { transform: [{ rotate: '0deg' }, { scale: 1 }] } }));

/**
 * Sonucun kartlardaki tek işareti: sağ üst köşeye, kenarın üstüne basılır. Eğik gelir, düz oturur.
 * Ekran okuyucu görmez: durumu kartın adı söyler.
 */
export function FaceBadge({ status, label, plain, size = 'md', delay = 0 }: FaceBadgeProps) {
  const t = useTokens();
  const settled = use(SettledContext);
  const { badge } = t.wordFace;
  const grown = badge.type.fontSize * useTextScale(badge.type.fontSize);
  const [room, setRoom] = useState(Infinity);
  if (!status) return null;
  const ink = badge.text[faceKey(status)];
  const worded = label !== undefined && (plain || room > WORD_ROOM * grown);
  const small = size === 'sm';
  return (
    <View
      aria-hidden
      onLayout={({ nativeEvent: { layout } }) => setRoom(layout.width)}
      // Harf taşında ortası tam kenar çizgisinin üstündedir: yükselen harflerin tepesine değmez.
      style={[styles.badge, { top: small ? -t.lineWidth.control : badge.center, end: -badge.end[size] }]}
    >
      <Animated.View
        key={status}
        style={[
          styles.pill,
          { gap: badge.gap, minWidth: badge.height[size], minHeight: badge.height[size], borderRadius: t.radius.tag, backgroundColor: badge.fill[faceKey(status)] },
          worded && { paddingStart: plain ? badge.padding : badge.paddingIcon, paddingEnd: badge.padding },
          !settled && animate([stampIn(t), t.motion.check, { delay }], [fade, t.motion.fade, { delay }]),
        ]}
      >
        {!plain && (
          <InkContext value={ink}>
            {/* "Henüz değil" oku bir tur döner. */}
            <Animated.View style={status === 'not-yet' && !settled && animate([turn, t.motion.icon, { delay }])}>
              <Icon icon={status === 'not-yet' ? NotYetIcon : CheckIcon} tone="inherit" style={small && { transform: [{ scale: badge.icon.sm / t.size.icon.sm }] }} />
            </Animated.View>
          </InkContext>
        )}
        {worded && <Text style={[badge.type, { color: ink }]}>{label}</Text>}
      </Animated.View>
    </View>
  );
}

/** Durum katmanının rengi: `StateLayer` ile kullanılır. */
export const faceState = (t: Tokens, status: Exclude<FaceStatus, 'disabled'> | null) => {
  const key = status === 'not-yet' ? 'notYet' : (status ?? 'selected');
  return { visible: status !== null, fill: t.wordFace.fill[key], border: t.wordFace.border[key], line: t.lineWidth.selected };
};

/** Eşleşen kart bir kez basar: iner ve yerine oturur. */
export const pat = fromTokens((t: Tokens): Keyframes => ({ '0%': { transform: [{ scale: 1 }] }, '40%': { transform: [{ scale: t.scale.pressed }] }, '100%': { transform: [{ scale: 1 }] } }));

const styles = StyleSheet.create({
  face: { alignItems: 'center', justifyContent: 'center', width: '100%' },
  // Dar kartta iki yandan birden küçülür: arkasındaki leke yuvarlak kalır.
  art: { maxWidth: '100%', aspectRatio: 1 },
  fill: { width: '100%', height: '100%' },
  text: { maxWidth: '100%' },
  center: { textAlign: 'center' },
  // Yüksekliği yoktur: kartın içini itmez.
  badge: { position: 'absolute', start: 0, height: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', pointerEvents: 'none', zIndex: 1 },
  pill: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
});
