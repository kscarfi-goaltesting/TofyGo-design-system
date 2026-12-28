import { useId } from 'react';
import { useMessages, WordCardTexts, type WordCardProps as CoreWordCardProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';
import { ListenButton, useWordAudio } from '../internal/word-audio.tsx';
import { FaceBadge, WordFace } from '../internal/word-face.tsx';

export interface WordCardProps extends CoreWordCardProps, WebProps<HTMLElement> {}

export function WordCard({ text, word, source, onPress, status = 'idle', audio, parts, spokenPart, size = 'md', testID, className, id, ref }: WordCardProps) {
  const messages = useMessages(WordCardTexts);
  const wordId = useId();
  const stateId = useId();
  const name = status === 'idle' ? wordId : `${wordId} ${stateId}`;
  const sound = useWordAudio(audio);
  const { props } = usePress({ onPress, moment: 'select' });
  const Tag = onPress ? 'div' : 'article';
  const mark = status === 'idle' ? null : status;
  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      id={id}
      className={cx('ds-word-card', onPress && 'ds-press', className)}
      data-size={size}
      data-status={status}
      data-lit={mark === 'correct' || mark === 'not-yet' || undefined}
      data-testid={testID}
      aria-labelledby={onPress ? undefined : name}
    >
      <span className="ds-state" data-visible={mark ? true : undefined} />
      {/* Basılan kartta kelimeyi buton söyler. Aynı yazı okuyucuya ikinci kez gelmez. */}
      <span id={wordId} className="ds-word-card__content" lang="en" aria-hidden={onPress ? true : undefined}>
        <WordFace text={text} word={word} source={source} size={size} speaking={sound.speaking} spot={mark !== 'correct' && mark !== 'not-yet'} parts={parts} spokenPart={spokenPart} />
      </span>
      {mark && !onPress && (
        <span id={stateId} className="ds-hidden">
          {messages[mark]}
        </span>
      )}
      <FaceBadge status={mark} label={mark ? messages[mark] : undefined} />
      {/* Buton kartın üstünü kaplar. Dinle butonu onun içinde değil üstünde durur: iki iş karışmaz. */}
      {onPress && (
        <button {...props} type="button" className="ds-word-card__press">
          <span className="ds-hidden">
            <span lang="en">{text}</span>
            {mark && ` ${messages[mark]}`}
          </span>
        </button>
      )}
      {sound.has && (
        <span className="ds-word-card__audio">
          <ListenButton audio={sound} text={text} />
        </span>
      )}
    </Tag>
  );
}
