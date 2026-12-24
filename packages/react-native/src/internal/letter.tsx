import { type Ref } from 'react';
import { StyleSheet, Text, View, type HostInstance, type LayoutChangeEvent, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import type { LetterTileSize, LetterTileStatus } from '@tofygo/core';
import { useReducedMotion, useTokens } from '../TofyProvider/context.ts';
import { Lit, useLitTokens } from './lit.tsx';
import { animate, fade, type Keyframes } from './motion.ts';
import { PressBox } from './press.tsx';
import { useTextScale } from './text-scale.ts';
import { FaceBadge, pat } from './word-face.tsx';

/** Harfin geldiği yer, yeni yuvasına göre. `key` değişince hareket yeniden başlar. */
export interface Flight {
  key: number;
  x: number;
  y: number;
}

export interface LetterBoxProps {
  /** `null`: kelimede boş yer. */
  letter: string | null;
  /** Ekran okuyucunun söylediği ad. */
  name: string;
  status?: LetterTileStatus | undefined;
  size?: LetterTileSize | undefined;
  onPress?: (() => void) | undefined;
  /** Sıradaki harf buraya düşer. */
  next?: boolean | undefined;
  /** Kelime tamamlanınca basma sırası, soldan sağa. */
  wave?: number | undefined;
  flight?: Flight | undefined;
  onLayout?: ((event: LayoutChangeEvent) => void) | undefined;
  testID?: string | undefined;
  style?: StyleProp<ViewStyle>;
  ref?: Ref<HostInstance> | undefined;
}

const fly = ({ x, y }: Flight): Keyframes => ({ from: { transform: [{ translateX: x }, { translateY: y }] }, to: { transform: [{ translateX: 0 }, { translateY: 0 }] } });

/**
 * Harfin yuvası ve üstündeki taş. LetterTile ile SpellRow aynı parçayı çizer.
 * Harf gidince yuva yerinde kalır: ne tepsi kayar ne de okuyucunun imleci kaybolur.
 */
export function LetterBox({ letter, name, status = 'idle', size = 'lg', onPress, next, wave, flight, onLayout, testID, style, ref }: LetterBoxProps) {
  const t = useTokens();
  const reduced = useReducedMotion();
  const token = t.letterTile;
  // Taş yazıyla birlikte büyür: "m" yanlardan, "p" ile "q" kuyruğundan taşmaz.
  const em = token.type[size].fontSize * useTextScale(token.type[size].fontSize);
  const away = letter === null || status === 'placed';
  const mark = status === 'correct' || status === 'not-yet' ? status : null;
  const key = mark === 'not-yet' ? 'notYet' : 'correct';
  // Sonuçlanan taş ışıklıdır, altındaki yuva çevrenin temasında kalır.
  const { fill, border, text } = useLitTokens(mark !== null).letterTile;
  const off = status === 'disabled';
  const radius = token.radius[size];
  const line = t.lineWidth.control;
  // Renk son harf inerken gelir. Kelime tamamsa soldan sağa bir dalga geçer.
  const delay = t.delay.answer + (wave ?? 0) * t.delay.letter;
  const well = [styles.well, { width: Math.max(token.width[size], em * 1.3), height: Math.max(token.height[size], em * 1.6), borderRadius: radius, backgroundColor: token.well.fill }, next && { borderWidth: line, borderColor: token.well.next }];
  // Boş yerde bir yazı çizgisi durur: kaç harf gerektiği renge bakmadan sayılır.
  const blank = letter === null && (
    <View
      style={[styles.line, { width: token.well.line, height: token.well.lineHeight, bottom: token.well.lineInset - (next ? line : 0), borderRadius: t.radius.full, backgroundColor: token.well.ink }]}
    />
  );
  const face = !away && (
    <Animated.View
      key={flight?.key}
      style={[
        styles.face,
        { borderWidth: line, borderRadius: radius, borderColor: off ? border.disabled : border.default, backgroundColor: off ? fill.disabled : fill.default },
        flight && animate(reduced ? [fade, t.motion.fade] : [fly(flight), t.motion.place]),
      ]}
    >
      {mark && (
        <Animated.View
          key={mark}
          style={[
            styles.state,
            { top: -line, bottom: -line, left: -line, right: -line, borderWidth: t.lineWidth.selected, borderRadius: radius, borderColor: border[key], backgroundColor: fill[key] },
            animate([fade, t.motion.state, { delay }]),
          ]}
        />
      )}
      <Text accessibilityLanguage="en" style={[token.type[size], { color: off ? text.disabled : text.default }]}>
        {letter}
      </Text>
      {/* Taşın köşesinden dışarı taşar: harfin hiçbir parçasını örtmez. */}
      <Lit on={mark !== null}>
        <FaceBadge status={mark} size="sm" delay={delay} />
      </Lit>
    </Animated.View>
  );
  return (
    <Animated.View onLayout={onLayout} style={[flight && !away && styles.flying, wave !== undefined && animate([pat(t), t.motion.place, { delay }]), style]}>
      {onPress ? (
        <PressBox ref={ref} testID={testID} onPress={onPress} inactive={away || status === 'correct' || off} sound="letter" pressedFill="transparent" radius={radius} focusable={!away} aria-label={name} style={well}>
          {blank}
          {face}
        </PressBox>
      ) : (
        <View ref={ref} testID={testID} accessible role="img" aria-label={name} style={well}>
          {blank}
          {face}
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  well: { flexShrink: 0 },
  face: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  state: { position: 'absolute' },
  line: { position: 'absolute', alignSelf: 'center' },
  // Uçan harf öbür taşların üstünden geçer.
  flying: { zIndex: 1 },
});
