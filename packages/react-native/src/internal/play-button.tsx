import type { Ref } from 'react';
import { StyleSheet, Text, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { useLoadingDelay, type AudioPhase } from '@ds/core';
import { FastForwardIcon, PauseIcon, PlayIcon, RetryIcon, RewindIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { InkContext } from './ink.ts';
import { animate, fade, settleFrom } from './motion.ts';
import { PressBox } from './press.tsx';
import { fromTokens } from './styles.ts';

export interface PlayButtonProps {
  phase: AudioPhase;
  words: { play: string; pause: string; again: string };
  onPress: () => void;
  size?: 'md' | 'lg' | undefined;
  /** Koyu zeminde tek vurgu alanı. */
  accent?: boolean | undefined;
  testID?: string | undefined;
  ref?: Ref<HostInstance> | undefined;
}

const arrive = fromTokens((t) => settleFrom(t.scale.mark));

/** Oynat, durdur, bir daha. Ses gelirken de "durdur" kalır: bekleyen çocuk vazgeçebilir. */
export function PlayButton({ phase, words, onPress, size = 'md', accent, testID, ref }: PlayButtonProps) {
  const t = useTokens();
  const token = t.player.play;
  const colors = accent ? token.accent : token;
  const side = token.size[size];
  const busy = phase === 'playing' || phase === 'loading';
  const late = !['idle', 'waiting'].includes(useLoadingDelay(phase === 'loading'));
  const face = late ? 'wait' : busy ? 'pause' : phase === 'ended' ? 'again' : 'play';
  const icon = { pause: PauseIcon, again: RetryIcon, play: PlayIcon, wait: PauseIcon }[face];
  return (
    <PressBox
      ref={ref}
      testID={testID}
      onPress={onPress}
      // Tıklama sesi istenmez: hemen ardından ses başlar.
      moment="listen"
      pressedFill={colors.pressed}
      radius={t.radius.full}
      aria-label={busy ? words.pause : phase === 'ended' ? words.again : words.play}
      aria-busy={phase === 'loading' || undefined}
      style={[styles.box, { width: side, height: side, backgroundColor: colors.fill }]}
    >
      {(presses) => (
        <InkContext value={colors.icon}>
          <Animated.View key={face} style={presses > 0 && animate([arrive(t), t.motion.check], [fade, t.motion.fade])}>
            {face === 'wait' ? <Spinner size={size === 'lg' ? 'md' : 'sm'} delayed={false} label="" tone="inherit" /> : <Icon icon={icon} size={size === 'lg' ? 'lg' : 'md'} tone="inherit" />}
          </Animated.View>
        </InkContext>
      )}
    </PressBox>
  );
}

export interface JumpButtonProps {
  /** Eksi değer geri gider. */
  seconds: number;
  label: string;
  disabled?: boolean | undefined;
  onPress: () => void;
}

/** On saniye geri ya da ileri: sürüklemenin buton karşılığı. */
export function JumpButton({ seconds, label, disabled, onPress }: JumpButtonProps) {
  const token = useTokens().player.jump;
  const { fill, icon } = disabled ? token.disabled : token;
  return (
    <PressBox onPress={onPress} inactive={disabled} pressedFill={token.pressed} radius={token.radius} aria-label={label} style={[styles.box, { minWidth: token.size, minHeight: token.size, padding: token.padding, backgroundColor: fill }]}>
      {(presses) => (
        <InkContext value={icon}>
          <Icon icon={seconds < 0 ? RewindIcon : FastForwardIcon} tone="inherit" playKey={presses} />
          <Text style={[token.number, { color: icon }]} aria-hidden>
            {Math.abs(seconds)}
          </Text>
        </InkContext>
      )}
    </PressBox>
  );
}

const styles = StyleSheet.create({ box: { alignItems: 'center', justifyContent: 'center' } });
