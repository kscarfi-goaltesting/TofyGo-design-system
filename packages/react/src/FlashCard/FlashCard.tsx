import { useId } from 'react';
import { FlashCardTexts, useControllableState, useMessages, type FlashCardProps as CoreFlashCardProps } from '@ds/core';
import { FlashcardsIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from '../internal/cx.ts';
import { Flip, useTurn } from '../internal/flip.tsx';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';
import { ListenButton, useWordAudio } from '../internal/word-audio.tsx';
import { FaceEmblem, WordFace } from '../internal/word-face.tsx';

export interface FlashCardProps extends CoreFlashCardProps, WebProps<HTMLButtonElement> {}

export function FlashCard({ text, word, source, back, backLang = 'en', audio, flipped, defaultFlipped = false, onFlip, testID, className, id, ref }: FlashCardProps) {
  const messages = useMessages(FlashCardTexts);
  const hintId = useId();
  const [open, setOpen] = useControllableState({ value: flipped, defaultValue: defaultFlipped, onChange: onFlip });
  const side = open ? 'back' : 'front';
  const { turning, from, end } = useTurn(side);
  const sound = useWordAudio(audio);
  const { props } = usePress({ onPress: () => setOpen(!open), moment: 'card-flip', ref, id });
  const turned = !turning && from !== side;
  // İz yazının altında kalan boşluktadır. Yazı uzadıkça boşluk ve iz birlikte küçülür.
  const emblemRoom = (
    <span className="ds-flash-card__room">
      <FaceEmblem corner="bottom" />
    </span>
  );
  return (
    <div className={cx('ds-flash-card', className)} data-audio={sound.has || undefined} data-failed={sound.failed || undefined} data-turning={turning || undefined}>
      <button {...props} type="button" className="ds-flash-card__card ds-press" data-testid={testID} aria-describedby={hintId}>
        <Flip
          open={open}
          turning={turning}
          onEnd={end}
          front={
            <span className="ds-flash-card__face" data-lit>
              <span className="ds-hidden">{messages.front}. </span>
              <span className="ds-flash-card__room" />
              <WordFace text={text} word={word} source={source} size="lg" speaking={sound.speaking} />
              {emblemRoom}
              <span className="ds-flash-card__hint">
                <Icon icon={FlashcardsIcon} size="md" />
              </span>
            </span>
          }
          back={
            <span className="ds-flash-card__face ds-flash-card__face--back" data-lit>
              <span className="ds-hidden">{messages.back}. </span>
              <span className="ds-flash-card__room" />
              <span className="ds-flash-card__meaning" lang={backLang}>
                {back}
              </span>
              {emblemRoom}
              <span className="ds-flash-card__hint">
                <Icon icon={FlashcardsIcon} size="md" />
              </span>
            </span>
          }
        />
      </button>
      {sound.has && (
        <span className="ds-flash-card__audio" data-lit>
          <ListenButton audio={sound} text={text} />
        </span>
      )}
      <span id={hintId} hidden>
        {messages.flip}
      </span>
      <span className="ds-hidden" role="status">
        {turned && <span lang={open ? backLang : 'en'}>{open ? back : text}</span>}
      </span>
    </div>
  );
}
