import { useId } from 'react';
import type { CardProps as CoreCardProps } from '@ds/core';
import { CheckCircleIcon } from '@ds/icons';
import { cx } from '../internal/cx.ts';
import { Mark } from '../internal/Mark.tsx';
import { usePress } from '../internal/press.ts';
import { SurfaceContext } from '../internal/surface.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface CardProps extends CoreCardProps, WebProps<HTMLDivElement> {}

export function Card({ children, size = 'lg', onPress, selected, disabled, accessibilityLabel, testID, className, id, ref }: CardProps) {
  const contentId = useId();
  const selectable = selected !== undefined;
  const { props } = usePress({ onPress, inactive: disabled, moment: selectable ? 'select' : 'tap' });
  return (
    <div
      ref={ref}
      id={id}
      className={cx('ds-card', onPress && 'ds-press', className)}
      data-size={size}
      data-selected={selected || undefined}
      data-disabled={disabled || undefined}
      data-testid={testID}
    >
      {selectable && <span className="ds-state" data-under data-visible={selected || undefined} />}
      <div id={contentId} className="ds-card__content" data-marked={selectable || undefined}>
        <SurfaceContext value={null}>{children}</SurfaceContext>
      </div>
      {selectable && <Mark icon={CheckCircleIcon} visible={selected} tone="primary" className="ds-card__mark" />}
      {/* Buton kartın üstünü kaplar: içindeki başlık ve metin kendi anlamıyla kalır, adını da onlardan alır. */}
      {onPress && (
        <button
          {...props}
          type="button"
          className="ds-card__press"
          aria-label={accessibilityLabel}
          aria-labelledby={accessibilityLabel ? undefined : contentId}
          aria-pressed={selected}
          aria-disabled={disabled || undefined}
        />
      )}
    </div>
  );
}
