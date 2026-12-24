import type { CSSProperties } from 'react';
import { LessonProgressTexts, mostPrints, useLessonProgress, useMessages, type LessonProgressProps as CoreLessonProgressProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import { PawGlyph } from '../internal/paw.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface LessonProgressProps extends CoreLessonProgressProps, WebProps<HTMLDivElement> {}

export function LessonProgress({ value: asked, total: count, label, lessonId, testID, className, id, ref }: LessonProgressProps) {
  const messages = useMessages(LessonProgressTexts);
  const { value, total, ratio } = useLessonProgress({ value: asked, total: count, lessonId });
  return (
    <div ref={ref} id={id} className={cx('tg-lesson-progress', className)} data-testid={testID}>
      <div
        className="tg-lesson-progress__track"
        role="progressbar"
        aria-label={label ?? messages.label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={value}
        aria-valuetext={messages.value(value, total)}
        style={{ '--_ratio': ratio } as CSSProperties}
      >
        <span className="tg-lesson-progress__fill" />
        {total <= mostPrints
          ? Array.from({ length: total }, (_, index) => (
              <span key={index} className="tg-lesson-progress__print" data-visible={index < value || undefined} style={{ '--_at': (index + 1) / total } as CSSProperties}>
                <PawGlyph flat />
              </span>
            ))
          : Array.from({ length: total - 1 }, (_, index) => (
              <span key={index} className="tg-lesson-progress__notch" data-visible={index + 1 < value || undefined} style={{ '--_at': (index + 1) / total } as CSSProperties} />
            ))}
      </div>
      {/* En uzun sayının yeri baştan ayrılır: "10 / 10" gelince çubuk kısalmaz. */}
      <span className="tg-lesson-progress__count" aria-hidden="true">
        <span className="tg-lesson-progress__space">{messages.short(total, total)}</span>
        <span>{messages.short(value, total)}</span>
      </span>
    </div>
  );
}
