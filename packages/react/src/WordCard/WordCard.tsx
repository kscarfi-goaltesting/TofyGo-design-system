import { useId } from 'react';
import { useMessages, WordCardTexts, type WordCardProps as CoreWordCardProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';
import { ListenButton, useWordAudio } from '../internal/word-audio.tsx';
import { FaceBadge, WordFace } from '../internal/word-face.tsx';

export interface WordCardProps extends CoreWordCardProps, WebProps<HTMLElement> {}

export function WordCard({ text, word, source, onPress, status = 'idle', audio, size = 'md', testID, className, id, ref }: WordCardProps) {
  const messages = useMessages(WordCardTexts);
  const nameId = useId();
  const sound = useWordAudio(audio);
  const { props } = usePress({ onPress, sound: 'select' });
  const Tag = onPress ? 'div' : 'article';
  const mark = status === 'idle' ? null : status;
  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      id={id}
      className={cx('tg-word-card', onPress && 'tg-press', className)}
      data-size={size}
      data-status={status}
      data-testid={testID}
      aria-labelledby={onPress ? undefined : nameId}
    >
      <span className="tg-state" data-visible={mark ? true : undefined} />
      <span id={nameId} className="tg-word-card__content">
        <WordFace text={text} word={word} source={source} size={size} speaking={sound.speaking} />
        {mark && <span className="tg-hidden">, {messages[mark]}</span>}
      </span>
      <FaceBadge status={mark} label={mark ? messages[mark] : undefined} />
      {/* Buton kartın üstünü kaplar. Dinle butonu onun içinde değil üstünde durur: iki iş karışmaz. */}
      {onPress && <button {...props} type="button" className="tg-word-card__press" aria-labelledby={nameId} />}
      {sound.has && (
        <span className="tg-word-card__audio">
          <ListenButton audio={sound} text={text} />
        </span>
      )}
    </Tag>
  );
}
