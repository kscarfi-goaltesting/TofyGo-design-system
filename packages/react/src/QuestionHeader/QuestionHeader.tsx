import { QuestionHeaderTexts, useMessages, type QuestionHeaderProps as CoreQuestionHeaderProps } from '@tofygo/core';
import { AudioButton } from '../AudioButton/AudioButton.tsx';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface QuestionHeaderProps extends CoreQuestionHeaderProps, WebProps<HTMLElement> {}

export function QuestionHeader({ children, audio, onListen, playing, position, testID, className, id, ref }: QuestionHeaderProps) {
  const messages = useMessages(QuestionHeaderTexts);
  const listens = audio !== undefined || onListen !== undefined;
  return (
    // `header` sayfanın üst bölümü sayılmasın: rolü kaldırılır, sorunun kendisi başlıktır.
    <header ref={ref} id={id} role="none" className={cx('tg-question-header', className)} data-testid={testID}>
      <h1 className="tg-question-header__text">
        {position && <span className="tg-hidden">{position}. </span>}
        <span lang="en">{children}</span>
      </h1>
      {/* Okuyucu önce soruyu söyler. Buton solda durur ama sonra okunur. */}
      {listens && (
        <div className="tg-question-header__listen">
          <AudioButton text={children} label={messages.listen} source={audio} onPress={onListen} playing={playing} />
        </div>
      )}
    </header>
  );
}
