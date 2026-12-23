import type { CardProps as CoreCardProps } from '@tofygo/core';
import { CheckCircleIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface CardProps extends CoreCardProps, WebProps<HTMLDivElement> {}

export function Card({ children, size = 'md', onPress, selected, disabled, accessibilityLabel, testID, className, id, ref }: CardProps) {
  const pressable = Boolean(onPress) && !disabled;
  return (
    <div
      ref={ref}
      id={id}
      className={cx('tg-card', className)}
      data-size={size}
      data-selected={selected ? '' : undefined}
      data-disabled={disabled || undefined}
      data-testid={testID}
    >
      {onPress && (
        <button
          type="button"
          className="tg-card__press"
          disabled={disabled}
          aria-label={accessibilityLabel}
          aria-pressed={selected}
          onClick={pressable ? onPress : undefined}
        />
      )}
      <div className="tg-card__content">{children}</div>
      {selected !== undefined && <Icon icon={CheckCircleIcon} size="sm" tone="primary" className="tg-card__check" />}
    </div>
  );
}
