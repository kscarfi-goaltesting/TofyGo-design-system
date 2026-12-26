import type { CSSProperties } from 'react';
import { commonTexts, LessonProgressTexts, mostPrints, useLessonProgress, useMessages, type LessonProgressProps as CoreLessonProgressProps } from '@ds/core';
import { CloseIcon } from '@ds/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { cx } from '../internal/cx.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface LessonProgressProps extends CoreLessonProgressProps, WebProps<HTMLDivElement> {}

export function LessonProgress({ value: asked, total: count, label, lessonId, onClose, testID, className, id, ref }: LessonProgressProps) {
  const messages = useMessages(LessonProgressTexts);
  const { close } = useMessages(commonTexts);
  const { value, total, ratio } = useLessonProgress({ value: asked, total: count, lessonId });
  return (
    <div ref={ref} id={id} className={cx('ds-lesson-progress', 'ds-wide', className)} data-testid={testID}>
      {onClose && (
        <span className="ds-lesson-progress__close">
          <IconButton icon={CloseIcon} label={close} size="md" onPress={onClose} />
        </span>
      )}
      <div
        className="ds-lesson-progress__track"
        role="progressbar"
        aria-label={label ?? messages.label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={value}
        aria-valuetext={messages.value(value, total)}
        style={{ '--_ratio': ratio, '--_total': total } as CSSProperties}
      >
        <span className="ds-lesson-progress__fill" />
        {total <= mostPrints
          ? Array.from({ length: total }, (_, index) => (
              <span key={index} className="ds-lesson-progress__print" data-visible={index < value || undefined} style={{ '--_at': (index + 0.5) / total } as CSSProperties}>
                <EmblemGlyph flat />
              </span>
            ))
          : Array.from({ length: total - 1 }, (_, index) => (
              <span key={index} className="ds-lesson-progress__notch" data-visible={index + 1 < value || undefined} style={{ '--_at': (index + 1) / total } as CSSProperties} />
            ))}
      </div>
      {/* En uzun sayının yeri baştan ayrılır: "10 / 10" gelince çubuk kısalmaz. */}
      <span className="ds-lesson-progress__count" aria-hidden="true">
        <span className="ds-lesson-progress__space">{messages.short(total, total)}</span>
        <span>{messages.short(value, total)}</span>
      </span>
    </div>
  );
}
