import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { MemoryTileTexts, sayPlace, useMessages, useMoment, type MemoryTileProps as CoreMemoryTileProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { announce } from '../internal/announce.ts';
import { useUpTo } from '../internal/container.tsx';
import { Flip, useTurn } from '../internal/flip.tsx';
import { Lit, useLitTokens } from '../internal/lit.tsx';
import { animate, fade } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { StampShape } from '../internal/stamp-shape.tsx';
import { StateLayer } from '../internal/StateLayer.tsx';
import { useTextScale } from '../internal/text-scale.ts';
import { FaceBadge, faceState, pat, WordFace } from '../internal/word-face.tsx';

export interface MemoryTileProps extends CoreMemoryTileProps, NativeProps {}

export function MemoryTile({ text, word, source, position, status, onPress, size = 'md', testID, style, ref }: MemoryTileProps) {
  const messages = useMessages(MemoryTileTexts);
  const place = sayPlace(position, messages.position);
  const t = useTokens();
  const moment = useMoment();
  const token = t.memoryTile;
  const face = size === 'md' ? 'sm' : 'md';
  const upTo = useUpTo(token.maxWidth[size] * useTextScale(t.wordFace.type[face].fontSize));
  const open = status !== 'hidden';
  // Sonradan açılan taş önce döner, sonra basar. Eşi o dönerken bekler: ikisi iki amblem gibi arka arkaya basar.
  const { turning, from, cut } = useTurn(status, t.motion.flipSmall, (before) => {
    if (status === 'matched' && before === 'hidden') moment('match');
  });
  const matched = status === 'matched' && !turning;
  const { wordFace } = useLitTokens(matched);
  const second = from === 'hidden';
  const delay = second && !cut ? t.delay.pair : 0;
  const name = status === 'matched' ? messages.matched(text) : status === 'flipped' ? messages.flipped(text, place) : messages.hidden(place);
  const line = t.lineWidth.control;
  const radius = token.radius[size];
  const side = { flexGrow: 1, minHeight: token.height[size], padding: token.padding[size] - line, borderWidth: line, borderColor: wordFace.border.default, borderRadius: radius };

  // Odak taşın üstünde kalır; değişen adını her okuyucu kendiliğinden söylemez. Çift bir kez duyurulur.
  const said = turning || !second || !open ? '' : status === 'matched' ? name : text;
  useEffect(() => {
    if (said) announce(said);
  }, [said]);

  return (
    <View style={[upTo, style]}>
      {/* Sırasında daha uzun bir taş varsa onun boyuna uzar. */}
      <Animated.View style={[styles.grow, matched && from !== 'matched' && !cut && animate([pat(t), t.motion.place, { delay }])]}>
        <PressBox
          ref={ref}
          testID={testID}
          onPress={onPress}
          inactive={open}
          moment="card-flip"
          pressedFill="transparent"
          radius={radius}
          aria-label={name}
          style={styles.grow}
        >
          <Flip
            open={open}
            turning={turning}
            motion={t.motion.flipSmall}
            front={
              <View style={[side, styles.closed, { backgroundColor: token.back.fill }]}>
                <StampShape size={token.place[size]} color={token.back.place} style={{ transform: [{ rotate: `${-t.tilt.mark}deg` }] }} />
              </View>
            }
            back={
              <View style={[side, styles.face, { backgroundColor: wordFace.fill.default }]}>
                <Lit on={matched}>
                  {matched && (
                    <Animated.View style={[StyleSheet.absoluteFill, from !== 'matched' && !cut && animate([fade, t.motion.state, { delay }])]}>
                      <StateLayer {...faceState({ ...t, wordFace }, 'correct')} radius={radius} boxLine={line} settled />
                    </Animated.View>
                  )}
                  <WordFace text={text} word={word} source={source} size={face} caption={matched} spot={!matched} />
                  <FaceBadge status={matched ? 'correct' : null} delay={delay} />
                </Lit>
              </View>
            }
          />
        </PressBox>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  face: { justifyContent: 'center' },
  closed: { alignItems: 'center', justifyContent: 'center' },
  grow: { flexGrow: 1 },
});
