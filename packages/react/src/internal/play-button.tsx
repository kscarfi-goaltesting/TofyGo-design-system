import type { Ref } from 'react';
import { useLoadingDelay, type AudioPhase } from '@tofygo/core';
import { FastForwardIcon, PauseIcon, PlayIcon, RetryIcon, RewindIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { usePress } from './press.ts';

export interface PlayButtonProps {
  phase: AudioPhase;
  words: { play: string; pause: string; again: string };
  onPress: () => void;
  size?: 'md' | 'lg' | undefined;
  /** Koyu zeminde tek Street Light alanı. */
  accent?: boolean | undefined;
  testID?: string | undefined;
  ref?: Ref<HTMLButtonElement> | undefined;
}

/** Oynat, durdur, bir daha. Ses gelirken de "durdur" kalır: bekleyen çocuk vazgeçebilir. */
export function PlayButton({ phase, words, onPress, size = 'md', accent, testID, ref }: PlayButtonProps) {
  const busy = phase === 'playing' || phase === 'loading';
  const late = !['idle', 'waiting'].includes(useLoadingDelay(phase === 'loading'));
  // Tıklama sesi istenmez: hemen ardından ses başlar.
  const { props, presses } = usePress({ onPress, sound: null, ref });
  const face = late ? 'wait' : busy ? 'pause' : phase === 'ended' ? 'again' : 'play';
  const icon = { pause: PauseIcon, again: RetryIcon, play: PlayIcon, wait: PauseIcon }[face];
  return (
    <button {...props} type="button" className="tg-play-button tg-press" data-size={size} data-accent={accent || undefined} data-testid={testID} aria-label={busy ? words.pause : phase === 'ended' ? words.again : words.play} aria-busy={phase === 'loading' || undefined}>
      <span key={face} className="tg-play-button__face" data-arrives={presses > 0 || undefined}>
        {face === 'wait' ? <Spinner size={size === 'lg' ? 'md' : 'sm'} delayed={false} label="" tone="inherit" /> : <Icon icon={icon} size={size === 'lg' ? 'lg' : 'md'} tone="inherit" />}
      </span>
    </button>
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
  const { props, presses } = usePress({ onPress, inactive: disabled });
  return (
    <button {...props} type="button" className="tg-jump-button tg-press" data-disabled={disabled || undefined} aria-label={label} aria-disabled={disabled || undefined}>
      <Icon icon={seconds < 0 ? RewindIcon : FastForwardIcon} tone="inherit" playKey={presses} />
      <span aria-hidden="true">{Math.abs(seconds)}</span>
    </button>
  );
}
