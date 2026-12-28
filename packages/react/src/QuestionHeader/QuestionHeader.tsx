import type { CSSProperties } from 'react';
import { letterWidth, longestWord, QuestionHeaderTexts, sayPlace, useFresh, useMessages, type QuestionHeaderProps as CoreQuestionHeaderProps } from '@ds/core';
import { AudioButton } from '../AudioButton/AudioButton.tsx';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface QuestionHeaderProps extends CoreQuestionHeaderProps, WebProps<HTMLElement> {}

export function QuestionHeader({ children, audio, onListen, playing, position, testID, className, id, ref }: QuestionHeaderProps) {
  const messages = useMessages(QuestionHeaderTexts);
  const [key, fresh] = useFresh(children);
  const listens = audio !== undefined || onListen !== undefined;
  return (
    // `header` sayfanın üst bölümü sayılmasın: rolü kaldırılır, sorunun kendisi başlıktır.
    <header ref={ref} id={id} role="none" className={cx('ds-question-header', className)} data-testid={testID}>
      <h1 className="ds-question-header__text">
        {position && <span className="ds-hidden">{sayPlace(position, messages.position)}. </span>}
        <span key={key} lang="en" className="ds-question-header__sentence ds-whole" style={{ '--_longest': longestWord(children) * letterWidth } as CSSProperties} data-fresh={fresh}>
          {children}
        </span>
      </h1>
      {/* Okuyucu önce soruyu söyler. Buton solda durur ama sonra okunur. */}
      {listens && (
        <div className="ds-question-header__listen">
          <AudioButton text={children} label={messages.listen} source={audio} onPress={onListen} playing={playing} />
        </div>
      )}
    </header>
  );
}
