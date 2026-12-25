import { useEffect, useState } from 'react';
import { AudioButtonTexts, audioRates, soundGate, toSharedAudio, useAudioPlayer, useLoadingDelay, useMessages, type AudioButtonProps as CoreAudioButtonProps } from '@ds/core';
import { ListenIcon, SlowIcon, SoundOffIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useApp } from '../AppProvider/context.ts';
import { browserAudio } from '../internal/audio.ts';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { usePill } from '../internal/pill.ts';
import { usePress } from '../internal/press.ts';
import { withWord } from '../internal/spoken.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface AudioButtonProps extends CoreAudioButtonProps, WebProps<HTMLButtonElement> {}

export function AudioButton({ text, label, source, onPress, playing: given, loading: waiting, onEnd, slow, size = slow ? 'md' : 'lg', disabled: off, testID, className, id, ref }: AudioButtonProps) {
  const messages = useMessages(AudioButtonTexts);
  const disabled = useDisabled(off);
  const { createAudio = browserAudio } = useApp();
  const [shared, file] = typeof source === 'object' ? [source] : [undefined, source];
  const own = useAudioPlayer({ source: file ?? '', createAudio, rate: slow ? audioRates[0] : 1, onPhaseChange: (phase) => phase === 'ended' && onEnd?.() });
  const audio = shared ?? toSharedAudio(own);
  const playing = given ?? audio.playing;
  const loading = waiting ?? audio.loading;
  const { failed } = audio;
  const late = !['idle', 'waiting'].includes(useLoadingDelay(loading));

  // Sesi uygulama kendi çalıcısıyla çalıyorsa kapıyı da buton kapatır: kelime sürerken efekt çalmaz.
  const held = given && source === undefined;
  useEffect(() => (held ? soundGate.hold() : undefined), [held]);

  // Dalga ses başladığında bir kez oynar, sonra ikon sakin durur.
  const [wave, setWave] = useState({ playing, count: 0 });
  if (wave.playing !== playing) setWave({ playing, count: wave.count + (playing ? 1 : 0) });

  const { props } = usePress({
    // Buton efekt istemez: tıklama sesi kelimenin ilk harfini örterdi.
    moment: 'listen',
    inactive: disabled,
    ref,
    id,
    onPress: () => {
      onPress?.();
      if (source === undefined) return;
      // Kelime sürerken yeniden dokunan çocuk onu baştan duymak istiyor.
      audio.replay();
      if (playing) setWave((last) => ({ ...last, count: last.count + 1 }));
    },
  });
  const quiet = size === 'md' ? 'md' : 'lg';
  return (
    <span className={cx('ds-audio-button', usePill(), className)} data-size={size} data-slow={slow || undefined} data-playing={playing || undefined} data-disabled={disabled || undefined}>
      <span className="ds-audio-button__body">
        <span className="ds-audio-button__halo" />
        <button
          {...props}
          type="button"
          className="ds-audio-button__press ds-press"
          data-disabled={disabled || undefined}
          data-testid={testID}
          aria-busy={loading || undefined}
          aria-disabled={disabled || undefined}
        >
          <span className="ds-hidden">{label ?? withWord(slow ? messages.slowText : messages.playText, text)}</span>
          <span className="ds-audio-button__icon" data-hidden={late || undefined}>
            <Icon icon={failed ? SoundOffIcon : slow ? SlowIcon : ListenIcon} size={quiet} tone="inherit" playKey={wave.count} />
          </span>
          {late && (
            <span className="ds-audio-button__wait">
              <Spinner size={size === 'md' ? 'sm' : 'md'} delayed={false} label="" tone="inherit" />
            </span>
          )}
        </button>
      </span>
      <span role="status" className={failed ? 'ds-audio-button__message' : 'ds-hidden'}>
        {failed ? messages.error : late ? messages.loading : ''}
      </span>
    </span>
  );
}
