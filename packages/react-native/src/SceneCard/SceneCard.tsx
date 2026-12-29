import { use, useState } from 'react';
import { I18nManager, Image, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { sceneAspectRatio } from '@ds/art';
import { neighbourSources, sceneSources } from '@ds/art/native';
import { notchCorner, SceneCardTexts, useMessages, useSceneCard, type SceneCardProps as CoreSceneCardProps } from '@ds/core';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { AudioButton } from '../AudioButton/AudioButton.tsx';
import { RowContext, useUpTo } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useFilled } from '../internal/room.tsx';
import { SurfaceContext } from '../internal/surface.ts';
import { useTextScale } from '../internal/text-scale.ts';
import { useAudio } from '../internal/use-audio.ts';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden.tsx';
import { Waveform } from '../Waveform/Waveform.tsx';

export interface SceneCardProps extends CoreSceneCardProps, NativeProps {}

export function SceneCard({ city, speaker, audio, onListen, playing, alt, size = 'lg', testID, style, ref }: SceneCardProps) {
  const messages = useMessages(SceneCardTexts);
  const t = useTokens();
  const token = t.sceneCard;
  const card = useSceneCard(city, speaker, alt);
  const reduced = useReducedMotion();
  const ground = t.tone[use(SurfaceContext) ?? 'page'].surface;
  const [shared, file] = typeof audio === 'object' ? [audio] : [undefined, audio];
  const own = useAudio(file ?? '');
  const sound = shared ?? (file === undefined ? undefined : own);
  const speaking = playing ?? sound?.playing ?? false;
  const listens = sound !== undefined || onListen !== undefined;

  // Kart pencereden geniş olamaz: ölçülene kadar en iyi tahmin odur, resim bir an görünüp kaybolmaz.
  const window = useWindowDimensions();
  const [width, setWidth] = useState(window.width);
  const least = token.minWidth * useTextScale(t.type.body.fontSize);
  const drawn = card.scene !== undefined && width >= least;
  const { size: buttons, halo: halos, radius: radii } = t.audioButton;
  // Sorudan ve şıklardan kalan yer resmindir. Oyuğa yer kalmayınca resim butonun yanına geçer.
  const fills = drawn && size === 'fill';
  const { height, ref: place, onLayout } = useFilled(fills);
  const low = fills && listens && height !== undefined && height < token.minHeight;
  const mirrored = I18nManager.isRTL && { transform: [{ scaleX: -1 }] };
  return (
    <View ref={ref} testID={testID} onLayout={({ nativeEvent: { layout } }) => setWidth((last) => Math.round(layout.width) || last)} style={[useUpTo(t.size.content.default), fills && styles.rest, style]}>
      {drawn && (
        <View
          ref={place}
          onLayout={onLayout}
          role="img"
          accessible
          aria-label={card.label}
          style={[
            styles.picture,
            { borderRadius: t.image.radius.card, backgroundColor: t.image.fill },
            // En uzun hâlinin oranı token'dan gelir, en az buton kadardır; artan yer kartın altında kalır.
            fills ? [styles.grown, { minHeight: buttons.lg, maxHeight: width / token.ratio.fill }] : [styles.wide, { aspectRatio: size === 'md' ? token.ratio.md : sceneAspectRatio }],
            low ? { marginStart: buttons.lg + halos.lg } : listens && styles.notched,
          ]}
        >
          <Image source={sceneSources[card.scene!] as never} resizeMode="cover" fadeDuration={0} accessible={false} style={styles.fill} />
          <View style={[styles.speaker, { height: percent(token.speaker.height), bottom: percent(token.speaker.inset), end: percent(token.speaker.inset), aspectRatio: card.shape }]}>
            {card.speaker && (
              // Ağır kalkar, hızlı basar: komşu söze başlarken bir adım öne çıkar.
              <Animated.View style={[styles.person, { transform: [{ scale: speaking && !reduced ? t.scale.lifted : 1 }] }, transition(speaking ? t.motion.lift : t.motion.pressIn, 'transform')]}>
                <Image source={neighbourSources[card.speaker] as never} resizeMode="contain" fadeDuration={0} accessible={false} style={styles.fill} />
              </Animated.View>
            )}
            <Animated.View
              style={[
                styles.voice,
                // Komşusu çizilmemiş markada ses, onun duracağı yerdedir.
                card.speaker ? { end: '100%', marginEnd: t.space.sm } : { end: 0 },
                { padding: t.inner.sm, borderRadius: t.radius.inner, backgroundColor: t.fill.knob, opacity: speaking ? 1 : t.opacity.hidden },
                transition(t.motion.fade, 'opacity'),
              ]}
            >
              <InkContext value={t.text.onAccent}>
                <Waveform state={speaking ? 'playing' : 'idle'} tone="inherit" />
              </InkContext>
            </Animated.View>
          </View>
        </View>
      )}
      {card.scene && !drawn && <VisuallyHidden>{card.label}</VisuallyHidden>}
      {listens && (
        <View style={[styles.listen, drawn && { marginTop: -buttons.lg }]}>
          {drawn && !low && (
            // Oyuk butondan ve çalarken açılan izinden büyük değildir: iz karta tam yaslanır.
            <View style={[styles.notch, { top: -halos.lg, width: buttons.lg + halos.lg, borderTopEndRadius: radii.lg + halos.lg, backgroundColor: ground }]}>
              {[{ bottom: '100%' as const }, { bottom: 0, start: '100%' as const }].map((place) => (
                <Svg key={place.bottom} width={t.radius.inner} height={t.radius.inner} viewBox="0 0 1 1" style={[styles.corner, place, mirrored]}>
                  <Path d={notchCorner} fill={ground} />
                </Svg>
              ))}
            </View>
          )}
          <RowContext value={false}>
            {/* Ses gelmezse nedeni kartın altında, baştan yazar: buton yerinden oynamaz. */}
            <AudioButton text="" label={messages.listen} source={sound} onPress={onListen} playing={playing} style={styles.button} />
          </RowContext>
        </View>
      )}
    </View>
  );
}

const percent = (part: number) => `${part * 100}%` as const;

const styles = StyleSheet.create({
  rest: { flexGrow: 1, flexShrink: 1 },
  picture: { overflow: 'hidden' },
  grown: { flexGrow: 1 },
  wide: { width: '100%' },
  notched: { borderBottomStartRadius: 0 },
  fill: { position: 'absolute', width: '100%', height: '100%' },
  speaker: { position: 'absolute' },
  person: { width: '100%', height: '100%', transformOrigin: '50% 100%' },
  voice: { position: 'absolute', top: 0 },
  listen: { alignItems: 'flex-start' },
  button: { alignItems: 'flex-start' },
  notch: { position: 'absolute', start: 0, aspectRatio: 1 },
  corner: { position: 'absolute', start: 0 },
});
