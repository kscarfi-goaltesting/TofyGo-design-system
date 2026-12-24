import { useId } from 'react';
import { FlashCardTexts, useControllableState, useMessages, type FlashCardProps as CoreFlashCardProps } from '@tofygo/core';
import { FlashcardsIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from '../internal/cx.ts';
import { Flip, useTurn } from '../internal/flip.tsx';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';
import { ListenButton, useWordAudio } from '../internal/word-audio.tsx';
import { FacePaw, WordFace } from '../internal/word-face.tsx';

export interface FlashCardProps extends CoreFlashCardProps, WebProps<HTMLButtonElement> {}

export function FlashCard({ text, word, source, back, backLang = 'en', audio, flipped, defaultFlipped = false, onFlip, testID, className, id, ref }: FlashCardProps) {
  const messages = useMessages(FlashCardTexts);
  const hintId = useId();
  const [open, setOpen] = useControllableState({ value: flipped, defaultValue: defaultFlipped, onChange: onFlip });
  const side = open ? 'back' : 'front';
  const { turning, from, end } = useTurn(side);
  const sound = useWordAudio(audio);
  const { props } = usePress({ onPress: () => setOpen(!open), sound: 'card-flip', ref, id });
  const turned = !turning && from !== side;
  // İz yazının altında kalan boşluktadır. Yazı uzadıkça boşluk ve iz birlikte küçülür.
  const pawRoom = (
    <span className="tg-flash-card__room">
      <FacePaw corner="bottom" />
    </span>
  );
  return (
    <div className={cx('tg-flash-card', className)} data-audio={sound.has || undefined} data-failed={sound.failed || undefined} data-turning={turning || undefined}>
      <button {...props} type="button" className="tg-flash-card__card tg-press" data-testid={testID} aria-describedby={hintId}>
        <Flip
          open={open}
          turning={turning}
          onEnd={end}
          front={
            <span className="tg-flash-card__face" data-lit>
              <span className="tg-hidden">{messages.front}. </span>
              <span className="tg-flash-card__room" />
              <WordFace text={text} word={word} source={source} size="lg" speaking={sound.speaking} />
              {pawRoom}
              <span className="tg-flash-card__hint">
                <Icon icon={FlashcardsIcon} size="md" />
              </span>
            </span>
          }
          back={
            <span className="tg-flash-card__face tg-flash-card__face--back" data-lit>
              <span className="tg-hidden">{messages.back}. </span>
              <span className="tg-flash-card__room" />
              <span className="tg-flash-card__meaning" lang={backLang}>
                {back}
              </span>
              {pawRoom}
              <span className="tg-flash-card__hint">
                <Icon icon={FlashcardsIcon} size="md" />
              </span>
            </span>
          }
        />
      </button>
      {sound.has && (
        <span className="tg-flash-card__audio" data-lit>
          <ListenButton audio={sound} text={text} />
        </span>
      )}
      <span id={hintId} hidden>
        {messages.flip}
      </span>
      <span className="tg-hidden" role="status">
        {turned && <span lang={open ? backLang : 'en'}>{open ? back : text}</span>}
      </span>
    </div>
  );
}
