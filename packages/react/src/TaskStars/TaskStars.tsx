import { TaskStarsTexts, useMessages, type TaskStarsProps as CoreTaskStarsProps } from '@tofygo/core';
import { StarIcon } from '@tofygo/icons';
import { cx } from '../internal/cx.ts';
import { useMoment } from '../internal/moment.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface TaskStarsProps extends CoreTaskStarsProps, WebProps<HTMLSpanElement> {}

const stars = [1, 2, 3, 4];
const shape = StarIcon.paths[0]!.d;

export function TaskStars({ value, size = 'md', animated, testID, className, id, ref }: TaskStarsProps) {
  const messages = useMessages(TaskStarsTexts);
  const reduced = useReducedMotion();
  const { playing, end } = useMoment(animated ? 'stars' : null);
  return (
    <span
      ref={ref}
      id={id}
      className={cx('tg-task-stars', className)}
      data-size={size}
      data-playing={playing ? (reduced ? 'fade' : 'settle') : undefined}
      data-testid={testID}
      role="img"
      aria-label={messages.stars(value)}
      onAnimationEnd={({ target }) => {
        if ((target as Element).getAttribute('data-star') === String(value)) end();
      }}
    >
      {stars.map((star) => (
        <svg key={star} className="tg-task-stars__star" viewBox={`0 0 ${StarIcon.grid} ${StarIcon.grid}`} data-place={star} aria-hidden="true" focusable="false">
          <path d={shape} />
          {star <= value && <path className="tg-task-stars__full" data-star={star} d={shape} />}
        </svg>
      ))}
    </span>
  );
}
