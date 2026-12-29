import { useId, useState } from 'react';
import { AudioPlayerTexts, audioRates, timing, useAudioPlayer, useLoadingDelay, useMessages, usePresence, type AudioPlayerProps as CoreAudioPlayerProps } from '@ds/core';
import { ChevronDownIcon, SpeedIcon } from '@ds/icons';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Card } from '../Card/Card.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { useApp } from '../AppProvider/context.ts';
import { browserAudio } from '../internal/audio.ts';
import { cx } from '../internal/cx.ts';
import { JumpButton, PlayButton } from '../internal/play-button.tsx';
import { usePress } from '../internal/press.ts';
import { Scrubber } from '../internal/scrubber.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface AudioPlayerProps extends CoreAudioPlayerProps, WebProps<HTMLDivElement> {}

/** Tek dokunuşta atlanan süre, saniye. */
const JUMP = 10;

export function AudioPlayer({ title, level = 3, source, transcript, speeds = audioRates, onEnd, tone = 'plain', size = 'md', testID, className, id, ref }: AudioPlayerProps) {
  const messages = useMessages(AudioPlayerTexts);
  const { createAudio = browserAudio } = useApp();
  const player = useAudioPlayer({ source, createAudio, onPhaseChange: (phase) => phase === 'ended' && onEnd?.() });
  const { phase, position, duration, rate } = player;
  const late = !['idle', 'waiting'].includes(useLoadingDelay(phase === 'loading'));
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState(false);
  const words = usePresence(open, timing.reduced);
  const wordsId = useId();
  const speed = usePress({
    onPress: () => {
      setAsked(true);
      player.setRate(speeds[(speeds.indexOf(rate) + 1) % speeds.length] ?? 1);
    },
  });
  const show = usePress({ onPress: () => setOpen(!open) });
  const body = (
    <div className="ds-audio-player__body">
      <Heading level={level} size={size === 'lg' ? 'title' : 'card'}>
        {title}
      </Heading>
      <Scrubber label={messages.position} position={position} duration={duration} describe={messages.time} onSeek={player.seek} />
      <div className="ds-audio-player__controls">
        <JumpButton seconds={-JUMP} label={messages.backward(JUMP)} disabled={position === 0} onPress={() => player.seek(position - JUMP)} />
        <PlayButton phase={phase} words={messages} onPress={player.toggle} size={size} />
        <JumpButton seconds={JUMP} label={messages.forward(JUMP)} disabled={duration === null || position >= duration} onPress={() => player.seek(position + JUMP)} />
      </div>
      {phase === 'error' && <p className="ds-audio-player__message">{messages.error}</p>}
      <div className="ds-audio-player__extras">
        {speeds.length > 1 && (
          <button {...speed.props} type="button" className="ds-audio-player__chip ds-press" aria-label={`${messages.speed}, ${messages.rate(rate)}`}>
            <Icon icon={SpeedIcon} tone="inherit" />
            {messages.rate(rate)}
          </button>
        )}
        <button {...show.props} type="button" className="ds-audio-player__chip ds-press" aria-expanded={open} aria-controls={words.isMounted ? wordsId : undefined}>
          {open ? messages.hideText : messages.showText}
          <span className="ds-audio-player__chevron" data-open={open || undefined}>
            <Icon icon={ChevronDownIcon} tone="inherit" />
          </span>
        </button>
      </div>
      {words.isMounted && (
        <p id={wordsId} className="ds-audio-player__words" data-closing={words.phase === 'closing' || undefined}>
          {transcript}
        </p>
      )}
    </div>
  );
  return (
    <div ref={ref} id={id} role="group" aria-label={title} className={cx('ds-audio-player', className)} data-size={size} data-tone={tone} data-testid={testID}>
      {tone === 'record' ? (
        <Surface tone="record" rounded padding={size}>
          {body}
        </Surface>
      ) : (
        <Card size={size}>{body}</Card>
      )}
      <span className="ds-hidden" role="status">
        {phase === 'error' ? messages.error : late ? messages.loading : asked ? messages.rate(rate) : ''}
      </span>
    </div>
  );
}
