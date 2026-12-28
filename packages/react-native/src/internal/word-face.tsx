import { use, useMemo, useState } from 'react';
import { Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { WordName } from '@ds/art';
import { wordSources } from '@ds/art/native';
import { tightParts, timing, useLastShown, usePresence, wordScale, type ImageSource } from '@ds/core';
import { CheckIcon, NotYetIcon } from '@ds/icons';
import type { Tokens, TypeStyle } from '@ds/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { imageSource } from './image-source.ts';
import { InkContext } from './ink.ts';
import { useLitTokens } from './lit.tsx';
import { animate, fade, fadeOut, transition, travel, turn, type Keyframes, type Path } from './motion.ts';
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
  /** Kelimenin parçaları. Verilince kelime yerinde ayrılır, kaldırılınca birleşir. */
  parts?: readonly string[] | undefined;
  /** Şu an duyulan parçanın sırası. */
  spokenPart?: number | null | undefined;
}

/** Kelimenin yüzü: çizim üstte ve büyük, kelime altında. WordCard, MemoryTile, FlashCard ve MatchPair aynı yüzü taşır. */
export function WordFace({ text, word, source, size, art, caption = true, speaking, spot, parts, spokenPart }: WordFaceProps) {
  const t = useTokens();
  const token = t.wordFace;
  const { fontScale } = useWindowDimensions();
  const given = token.type[size];
  const [width, setWidth] = useState(0);
  // Öğretilen kelime ortadan bölünmez: kart en uzun kelimeye dar gelirse yazı o kadar küçülür.
  const grown = given.fontSize * textScale(given.fontSize, fontScale);
  const fit = wordScale(text, width, grown);
  const type = fitType(given, fontScale, fit);
  const isSplit = parts !== undefined && parts.length > 1;
  const { phase, isMounted } = usePresence(isSplit, timing.place);
  const shown = useLastShown(isSplit, parts);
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
        {/* Parçalarına ayrılan kelimenin bütünü yerinde durur ama görünmez: kartın boyu değişmez. */}
        <Text accessibilityLanguage="en" style={[type, styles.center, { color: t.text.default }, isMounted && { opacity: t.opacity.hidden }]}>
          {text}
        </Text>
        {isMounted && shown && <Parts parts={shown} spokenPart={spokenPart} leaves={phase === 'closing'} type={given} size={grown} fit={fit} width={width} />}
      </Animated.View>
    </View>
  );
}

interface PartsProps {
  parts: readonly string[];
  spokenPart: number | null | undefined;
  leaves: boolean;
  type: TypeStyle;
  /** Yazının ekrandaki boyu, bütün kelimenin küçülme oranı ve kartın iç eni. */
  size: number;
  fit: number;
  width: number;
}

/** Kelimenin parçaları: bütün kelimenin harflerinin üstünden ayrılır, birleşince aynı yere döner. */
function Parts({ parts, spokenPart, leaves, type, size, fit, width }: PartsProps) {
  const t = useTokens();
  const lit = useLitTokens(true);
  const { fontScale } = useWindowDimensions();
  const token = t.wordFace.part;
  const count = parts.length;
  const padding = count >= tightParts ? token.paddingTight : token.padding;
  const step = 2 * padding + token.gap;
  // Parçalar ve araları karta sığmıyorsa harf küçülür. Hareket bütün kelimenin boyundan başlar ve orada biter.
  const small = Math.min(fit, wordScale(parts.join(''), width - count * step + token.gap, size));
  const whole = fit / small;
  const paths = useMemo(() => {
    const path = (away: Path['away'], home: Path['home']) => travel(leaves ? { away: home, home: away } : { away, home });
    return {
      row: path([{ scale: whole }], [{ scale: 1 }]),
      parts: Array.from({ length: count }, (_, index) => path([{ translateX: ((count - 1) / 2 - index) * step }], [{ translateX: 0 }])),
    };
  }, [leaves, whole, count, step]);
  return (
    <Animated.View aria-hidden style={[styles.parts, { gap: token.gap }, animate([paths.row, t.motion.place])]}>
      {parts.map((part, index) => (
        <Animated.View key={index} style={[{ paddingHorizontal: padding }, animate([paths.parts[index]!, t.motion.place])]}>
          <Animated.View style={[StyleSheet.absoluteFill, { borderRadius: token.radius, backgroundColor: token.fill.default }, animate([leaves ? fadeOut : fade, t.motion.fade])]}>
            <Animated.View style={[styles.fill, { borderRadius: token.radius, backgroundColor: token.fill.spoken, opacity: index === spokenPart ? 1 : 0 }, transition(t.motion.state, 'opacity')]} />
          </Animated.View>
          <Text style={[fitType(type, fontScale, small), { color: index === spokenPart ? lit.text.default : t.text.default }]}>{part}</Text>
        </Animated.View>
      ))}
    </Animated.View>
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
  // İngilizce kelime sağdan sola ekranda da soldan başlar.
  parts: { ...StyleSheet.absoluteFill, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', direction: 'ltr' },
  // Yüksekliği yoktur: kartın içini itmez.
  badge: { position: 'absolute', start: 0, height: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', pointerEvents: 'none', zIndex: 1 },
  pill: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
});
