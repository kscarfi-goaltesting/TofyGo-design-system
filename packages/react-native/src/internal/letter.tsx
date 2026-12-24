import { type Ref } from 'react';
import { StyleSheet, Text, View, type HostInstance, type LayoutChangeEvent, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import type { LetterTileSize, LetterTileStatus } from '@tofygo/core';
import { CheckIcon, NotYetIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useReducedMotion, useTokens } from '../TofyProvider/context.ts';
import { InkContext } from './ink.ts';
import { animate, fade, type Keyframes } from './motion.ts';
import { PressBox } from './press.tsx';
import { pat, stampIn } from './word-face.tsx';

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
  const away = letter === null || status === 'placed';
  const mark = status === 'correct' || status === 'not-yet' ? status : null;
  const key = mark === 'not-yet' ? 'notYet' : 'correct';
  const off = status === 'disabled';
  const radius = token.radius[size];
  const line = t.lineWidth.control;
  // Renk son harf inerken gelir. Kelime tamamsa soldan sağa bir dalga geçer.
  const delay = t.delay.answer + (wave ?? 0) * t.delay.letter;
  const well = [styles.well, { width: token.width[size], height: token.height[size], borderRadius: radius, backgroundColor: token.well.fill }, next && { borderWidth: line, borderColor: token.well.next }];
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
        { borderWidth: line, borderRadius: radius, borderColor: off ? token.border.disabled : token.border.default, backgroundColor: off ? token.fill.disabled : token.fill.default },
        flight && animate(reduced ? [fade, t.motion.fade] : [fly(flight), t.motion.place]),
      ]}
    >
      {mark && (
        <Animated.View
          key={mark}
          style={[
            styles.state,
            { top: -line, bottom: -line, left: -line, right: -line, borderWidth: t.lineWidth.selected, borderRadius: radius, borderColor: token.border[key], backgroundColor: token.fill[key] },
            animate([fade, t.motion.state, { delay }]),
          ]}
        />
      )}
      <Text accessibilityLanguage="en" style={[token.type[size], { color: off ? token.text.disabled : token.text.default }]}>
        {letter}
      </Text>
      {mark && (
        <Animated.View
          key={`${mark}-mark`}
          style={[
            styles.mark,
            { bottom: -token.mark.offset, width: token.mark.size, height: token.mark.size, borderRadius: t.radius.full, backgroundColor: token.mark.fill[key] },
            animate([stampIn(t), t.motion.check, { delay }], [fade, t.motion.fade, { delay }]),
          ]}
        >
          <InkContext value={token.mark.icon[key]}>
            <Icon icon={mark === 'correct' ? CheckIcon : NotYetIcon} size="sm" tone="inherit" />
          </InkContext>
        </Animated.View>
      )}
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
  mark: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  // Uçan harf öbür taşların üstünden geçer.
  flying: { zIndex: 1 },
});
