import { SpeechBubbleTexts, useMessages, type SpeechBubbleProps as CoreSpeechBubbleProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface SpeechBubbleProps extends CoreSpeechBubbleProps, WebProps<HTMLParagraphElement> {}

export function SpeechBubble({ children, side = 'start', lang, size = 'md', testID, className, id, ref }: SpeechBubbleProps) {
  const messages = useMessages(SpeechBubbleTexts);
  return (
    <p ref={ref} id={id} className={cx('ds-speech-bubble', className)} data-side={side} data-size={size} data-lit data-testid={testID}>
      <span className="ds-hidden">{messages.says} </span>
      <span lang={lang}>{children}</span>
    </p>
  );
}
