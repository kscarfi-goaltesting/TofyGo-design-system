import { useRef, useState } from 'react';
import { SpeakButtonTexts, useLoadingDelay, useMessages, useSpeechHelp, type SpeakButtonProps as CoreSpeakButtonProps } from '@ds/core';
import { ListenIcon, MicrophoneIcon, MicrophoneOffIcon, SpeakingIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { Waveform } from '../Waveform/Waveform.tsx';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { useLevel } from '../internal/level.ts';
import { ListeningCharacter } from '../internal/listening-character.tsx';
import { usePress } from '../internal/press.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { withWord } from '../internal/spoken.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface SpeakButtonProps extends CoreSpeakButtonProps, WebProps<HTMLButtonElement> {}

const icons = { mic: MicrophoneIcon, heard: SpeakingIcon, off: MicrophoneOffIcon };
type Face = keyof typeof icons | 'wave' | 'wait';

export function SpeakButton({ text, phase, misses, onSample, parts, onStart, onStop, level = 0, onSkip, character = true, size = 'xl', disabled: off, privacyNote, testID, className, id, ref }: SpeakButtonProps) {
  const messages = useMessages(SpeakButtonTexts);
  const disabled = useDisabled(off);
  const root = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const listening = phase === 'listening';
  const follows = listening && !reduced;
  const waiting = phase === 'asking' || phase === 'processing';
  const help = useSpeechHelp({ phase, misses, onSample });
  const shut = phase === 'denied' || phase === 'unavailable' || phase === 'offline';
  const sentence = phase === 'not-heard' && (help === 'slow' || help === 'other-way') ? help : phase;
  // Kelime parçalandıysa parçalar konuşurken de görünür; "bitince dokun" satırı yerini onlara bırakır.
  const split = parts !== undefined && !shut && phase !== 'heard' && (help === 'slow' || help === 'other-way');
  const late = !['idle', 'waiting'].includes(useLoadingDelay(waiting));
  useLevel(root, follows ? level : 0);
  const talking = listening || phase === 'asking';
  const { props, presses } = usePress({
    onPress: talking ? onStop : onStart,
    moment: null,
    inactive: disabled || phase === 'processing' || phase === 'unavailable',
    ref,
    id,
  });
  const inactive = disabled || phase === 'unavailable';
  const face: Face = late ? 'wait' : listening || phase === 'processing' ? 'wave' : shut ? 'off' : phase === 'heard' ? 'heard' : 'mic';
  // Önceki yüz yenisi gelirken söner: butonun içi bir an bile boş kalmaz.
  const [{ now, last }, setShown] = useState<{ now: Face; last?: Face }>({ now: face });
  if (now !== face) setShown({ now: face, last: now });
  return (
    <div ref={root} className={cx('ds-speak-button', className)} data-size={size} data-phase={phase} data-follows={follows || undefined} data-disabled={disabled || undefined} data-finished={phase === 'heard' || undefined}>
      <div ref={setStage} className="ds-speak-button__stage">
        <span className="ds-speak-button__ring" />
        <button
          {...props}
          type="button"
          className="ds-speak-button__press ds-press"
          data-disabled={inactive || undefined}
          data-testid={testID}
          aria-busy={waiting || undefined}
          aria-disabled={inactive || phase === 'processing' || undefined}
        >
          <span className="ds-hidden">{listening ? messages.stop : withWord(messages.start, text)}</span>
          {(last ? [face, last] : [face]).map((shown) => (
            <span
              key={shown}
              className="ds-speak-button__face"
              data-last={shown === last || undefined}
              onAnimationEnd={({ animationName }) => {
                if (animationName === 'ds-leave') setShown({ now: face });
              }}
            >
              {shown === 'wait' ? (
                <Spinner size="md" delayed={false} label="" tone="inherit" />
              ) : shown === 'wave' ? (
                <Waveform state="listening" level={listening ? level : 0} tone="inherit" />
              ) : (
                <Icon icon={icons[shown]} size="lg" tone="inherit" playKey={presses} />
              )}
            </span>
          ))}
        </button>
        {character && <ListeningCharacter phase={phase} stage={stage} />}
      </div>
      <span className="ds-speak-button__text">
        <span role="status" className="ds-speak-button__label">
          {messages[sentence]}
        </span>
        {/* Yeri baştan ayrılır: dinleme başlayınca ve kelime parçalanınca altındaki hiçbir şey kaymaz. */}
        {phase !== 'unavailable' && phase !== 'offline' && (
          <span className="ds-speak-button__line" data-parts={parts ? '' : undefined}>
            {split ? (
              <span className="ds-speak-button__parts" lang="en" aria-hidden="true">
                {parts.map((part, index) => (
                  <span key={index} className="ds-speak-button__part">
                    {part}
                  </span>
                ))}
              </span>
            ) : (
              <span className="ds-speak-button__hint" data-hidden={!(listening || phase === 'denied') || undefined}>
                {phase === 'denied' ? messages.help : messages.stop}
              </span>
            )}
          </span>
        )}
      </span>
      {(shut || help === 'other-way') && onSkip && (
        // Mikrofon kapalıyken tek yol budur ve ana butondur. Yeniden denenebiliyorsa mikrofonun yanında ikincidir.
        <Button icon={ListenIcon} variant={shut ? 'primary' : 'secondary'} onPress={onSkip} className="ds-speak-button__skip">
          {messages.skip}
        </Button>
      )}
      {privacyNote && <span className="ds-speak-button__note">{privacyNote}</span>}
    </div>
  );
}
