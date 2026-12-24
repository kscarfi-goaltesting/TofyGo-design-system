import { clampNumber, useLoadingDelay, type SkeletonProps as CoreSkeletonProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface SkeletonProps extends CoreSkeletonProps, WebProps<HTMLDivElement> {}

export function Skeleton({ shape = 'text', count: rows = shape === 'text' ? 3 : 1, label, testID, className, id, ref }: SkeletonProps) {
  const count = clampNumber(rows, { min: 1 });
  // Bölge boş doğar, yazısı sonra gelir: ekran okuyucu yalnızca değişen yazıyı söyler. İçerik bir saniyede gelirse hiç konuşmaz.
  const waiting = useLoadingDelay(true) === 'waiting';
  return (
    <div ref={ref} id={id} className={cx('tg-skeleton', className)} data-shape={shape} data-testid={testID} {...(label ? { role: 'status' } : { 'aria-hidden': true })}>
      {Array.from({ length: shape === 'text' || shape === 'row' ? count : 1 }, (_, index) =>
        shape === 'text' || shape === 'heading' ? (
          <span key={index} className="tg-skeleton__line" data-last={(count > 1 && index === count - 1) || undefined} />
        ) : shape === 'row' ? (
          <span key={index} className="tg-skeleton__row">
            <span className="tg-skeleton__block" />
            <span className="tg-skeleton__text">
              <span className="tg-skeleton__line" data-part="title" />
              <span className="tg-skeleton__line" data-part="description" />
            </span>
          </span>
        ) : (
          <span key={index} className="tg-skeleton__block" />
        ),
      )}
      {label && <span className="tg-hidden">{waiting ? '' : label}</span>}
    </div>
  );
}
