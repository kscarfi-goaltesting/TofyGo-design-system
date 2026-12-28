import { useState, type CSSProperties } from 'react';
import { commonTexts, LessonProgressTexts, useLessonProgress, useMessages, type LessonProgressProps as CoreLessonProgressProps } from '@ds/core';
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
  // Açılışta duran amblem kıpırdamaz, yalnızca ilerleyen çubukla birlikte basar.
  const [first] = useState(value);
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
        style={{ '--_ratio': ratio } as CSSProperties}
      >
        <span className="ds-lesson-progress__fill" data-started={value > 0 || undefined}>
          <span key={value} className="ds-lesson-progress__walker" data-stepped={value !== first || undefined}>
            <EmblemGlyph flat />
          </span>
        </span>
      </div>
      {/* En uzun sayının yeri baştan ayrılır: "10 / 10" gelince çubuk kısalmaz. */}
      <span className="ds-lesson-progress__count" aria-hidden="true">
        <span className="ds-lesson-progress__space">{messages.short(total, total)}</span>
        <span>{messages.short(value, total)}</span>
      </span>
    </div>
  );
}
