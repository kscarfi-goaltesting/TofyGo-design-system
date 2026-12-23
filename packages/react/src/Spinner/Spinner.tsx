import { useLoadingDelay, useMessages, type SpinnerProps as CoreSpinnerProps } from '@tofygo/core';
import { useTofy } from '../TofyProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { PawGlyph } from '../internal/paw.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface SpinnerProps extends CoreSpinnerProps, WebProps {
  /** `Button` içinde metnin rengini alır. */
  tone?: 'default' | 'inherit' | undefined;
}

export function Spinner({ label, size = 'md', delayed = true, tone = 'default', testID, className, id, ref }: SpinnerProps) {
  const messages = useMessages();
  const { motion } = useTofy();
  const phase = useLoadingDelay(true, { showAfter: delayed ? undefined : 0 });
  if (phase === 'waiting') return null;
  return (
    <span
      ref={ref}
      id={id}
      className={cx('tg-spinner', className)}
      role="status"
      data-size={size}
      data-tone={tone === 'inherit' ? 'inherit' : undefined}
      data-motion={motion === 'reduce' ? 'reduce' : undefined}
      data-testid={testID}
    >
      <PawGlyph
        padClassName="tg-spinner__pad"
        toeClassName={() => 'tg-spinner__toe'}
        className={undefined}
      />
      <span className="tg-hidden">{label ?? messages.common.loading}</span>
    </span>
  );
}
