import { commonTexts, useLoadingDelay, useMessages, type SpinnerProps as CoreSpinnerProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import { PawGlyph } from '../internal/paw.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface SpinnerProps extends CoreSpinnerProps, WebProps<HTMLSpanElement> {
  /** `inherit` bulunduğu yazının rengini alır. `Button` bunu kullanır. */
  tone?: 'default' | 'inherit' | undefined;
}

export function Spinner({ label, size = 'md', delayed = true, tone = 'default', testID, className, id, ref }: SpinnerProps) {
  const messages = useMessages(commonTexts);
  const waiting = useLoadingDelay(true, delayed ? {} : { showAfter: 0 }) === 'waiting';
  const text = label ?? messages.loading;
  return (
    <span
      ref={ref}
      id={id}
      className={cx('tg-spinner', className)}
      data-size={size}
      data-tone={tone}
      data-testid={testID}
      {...(text ? { role: 'status' } : { 'aria-hidden': true })}
    >
      {!waiting && <PawGlyph />}
      {text && <span className="tg-hidden">{waiting ? '' : text}</span>}
    </span>
  );
}
