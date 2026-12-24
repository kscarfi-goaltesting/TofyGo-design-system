import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { WordName } from '@tofygo/art';
import { wordSources } from '@tofygo/art/native';
import type { ImageSource } from '@tofygo/core';
import { CheckIcon, NotYetIcon } from '@tofygo/icons';
import type { Tokens } from '@tofygo/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { imageSource } from './image-source.ts';
import { InkContext } from './ink.ts';
import { animate, fade, transition, turn, type Keyframes } from './motion.ts';
import { PawPrint } from './paw.tsx';
import { fromTokens } from './styles.ts';

export type WordFaceSize = 'sm' | 'md' | 'lg';

export interface WordFaceProps {
  text: string;
  word?: WordName | undefined;
  source?: ImageSource | undefined;
  size: WordFaceSize;
  /** Çizimin altındaki kelime. `false`: yalnızca çizim görünür, kelimenin yeri hazır bekler. Çizimsiz yüzde kelime hep görünür. */
  caption?: boolean | undefined;
  /** Kelime çalıyor: çizim kalkar, susunca yerine basar. */
  speaking?: boolean | undefined;
}

/** Kelimenin yüzü: çizim üstte ve büyük, kelime altında. WordCard, MemoryTile, FlashCard ve MatchPair aynı yüzü taşır. */
export function WordFace({ text, word, source, size, caption = true, speaking }: WordFaceProps) {
  const t = useTokens();
  const token = t.wordFace;
  const type = token.type[size];
  const image = source !== undefined ? imageSource(source) : word && wordSources[word];
  const quiet = image !== undefined && !caption;
  const transform = speaking
    ? [{ translateY: -token.lift }, { scale: t.scale.lifted }]
    : [{ translateY: quiet ? (type.lineHeight + token.gap) / 2 : 0 }, { scale: 1 }];
  return (
    <View style={[styles.face, { gap: token.gap }]}>
      {image !== undefined && (
        // Ağır kalkar, hızlı basar: çizim adını söylüyor gibi.
        <Animated.View style={[styles.art, { transform }, transition(speaking || quiet ? t.motion.lift : t.motion.pressIn, 'transform')]}>
          <Image source={image} style={{ width: token.art[size], height: token.art[size], maxWidth: '100%' }} resizeMode="contain" fadeDuration={0} accessible={false} />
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

export type FaceStatus = 'selected' | 'correct' | 'not-yet';
export const faceKey = (status: FaceStatus) => (status === 'not-yet' ? 'notYet' : status);

export interface FaceBadgeProps {
  /** Boşken işaret yoktur. */
  status: FaceStatus | null;
  /** İşaretin sözü. Verilmezse yalnızca işaret durur ve kartın köşesine geçer. */
  label?: string | undefined;
  delay?: number | undefined;
  /** Yazısı sola dayalı kartta işaret sağa geçer. */
  end?: boolean | undefined;
}

/** İşaretin basılışı: eğik gelir, düz oturur. */
export const stampIn = fromTokens((t: Tokens): Keyframes => ({ from: { transform: [{ rotate: `${-t.tilt.mark}deg` }, { scale: t.scale.mark }] }, to: { transform: [{ rotate: '0deg' }, { scale: 1 }] } }));

/** Kartın üst kenarına basılan işaret: eğik gelir, düz oturur. Ekran okuyucu görmez: durumu kartın adı söyler. */
export function FaceBadge({ status, label, delay = 0, end }: FaceBadgeProps) {
  const t = useTokens();
  if (!status) return null;
  const { badge } = t.wordFace;
  const ink = badge.text[faceKey(status)];
  const corner = label === undefined;
  return (
    <View aria-hidden style={[styles.badge, { top: badge.center }, (corner || end) && styles.corner, end && { paddingEnd: t.space.sm }]}>
      <Animated.View
        key={status}
        style={[
          styles.pill,
          { gap: badge.gap, minWidth: badge.height, minHeight: badge.height, borderRadius: t.radius.full, backgroundColor: badge.fill[faceKey(status)] },
          corner ? { marginEnd: -badge.center } : { paddingStart: badge.paddingIcon, paddingEnd: badge.padding },
          animate([stampIn(t), t.motion.check, { delay }], [fade, t.motion.fade, { delay }]),
        ]}
      >
        <InkContext value={ink}>
          {/* "Henüz değil" oku bir tur döner. */}
          <Animated.View style={status === 'not-yet' && animate([turn, t.motion.icon, { delay }])}>
            <Icon icon={status === 'not-yet' ? NotYetIcon : CheckIcon} tone="inherit" />
          </Animated.View>
        </InkContext>
        {label !== undefined && <Text style={[badge.type, { color: ink }]}>{label}</Text>}
      </Animated.View>
    </View>
  );
}

/** Durum katmanının rengi: `StateLayer` ile kullanılır. */
export const faceState = (t: Tokens, status: FaceStatus | null) => {
  const key = faceKey(status ?? 'selected');
  return { visible: status !== null, fill: t.wordFace.fill[key], border: t.wordFace.border[key], line: t.lineWidth.selected };
};

/** Eşleşen kart bir kez basar: iner ve yerine oturur. */
export const pat = fromTokens((t: Tokens): Keyframes => ({ '0%': { transform: [{ scale: 1 }] }, '40%': { transform: [{ scale: t.scale.pressed }] }, '100%': { transform: [{ scale: 1 }] } }));

/** Renkli kart yüzünün dev pati izi: kısa kenarın 1,2 katı, köşeden taşar. */
export function FacePaw({ color, radius }: { color: string; radius: number }) {
  const t = useTokens();
  const [side, setSide] = useState(0);
  return (
    <View aria-hidden onLayout={({ nativeEvent: { layout } }) => setSide(Math.min(layout.width, layout.height))} style={[StyleSheet.absoluteFill, styles.paw, { borderRadius: radius }]}>
      {side > 0 && (
        <View style={[styles.print, { bottom: side * -0.28, end: side * -0.34, transform: [{ rotate: `${-t.tilt.paw}deg` }] }]}>
          <PawPrint size={side * 1.2} color={color} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  face: { alignItems: 'center', justifyContent: 'center', width: '100%' },
  art: { maxWidth: '100%' },
  text: { maxWidth: '100%' },
  center: { textAlign: 'center' },
  // Yüksekliği yoktur: kartın içini itmez.
  badge: { position: 'absolute', start: 0, end: 0, height: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 1 },
  corner: { justifyContent: 'flex-end' },
  paw: { overflow: 'hidden', pointerEvents: 'none' },
  print: { position: 'absolute' },
  pill: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
});
