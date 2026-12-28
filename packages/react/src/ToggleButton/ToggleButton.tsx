import { useControllableState, useGroupSize, type ToggleButtonProps as CoreToggleButtonProps } from '@ds/core';
import { CheckIcon } from '@ds/icons';
import { useAdultOnly } from '../internal/adult-only.ts';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { IconSwap } from '../internal/icon-swap.tsx';
import { usePill } from '../internal/pill.ts';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ToggleButtonProps extends CoreToggleButtonProps, WebProps<HTMLButtonElement> {}

/** Ölçüsü, kapalı görünüşü ve basışı Button'ınkidir (`Button.css`). */
export function ToggleButton({
  children,
  icon,
  selectedIcon = CheckIcon,
  selected,
  defaultSelected = false,
  onChange,
  size: own,
  shape,
  disabled: off,
  fullWidth,
  accessibilityLabel,
  testID,
  className,
  id,
  ref,
}: ToggleButtonProps) {
  const disabled = useDisabled(off);
  const size = useGroupSize(own);
  useAdultOnly('xs', size === 'xs');
  const [on, setOn] = useControllableState({ value: selected, defaultValue: defaultSelected, onChange });
  const { props } = usePress({ onPress: () => setOn(!on), inactive: disabled, moment: 'select', ref, id });
  return (
    <button
      {...props}
      type="button"
      className={cx('ds-button ds-toggle-button ds-press', usePill(shape), className)}
      data-variant="quiet"
      data-size={size}
      data-selected={on || undefined}
      data-full-width={fullWidth || undefined}
      data-disabled={disabled || undefined}
      data-testid={testID}
      aria-label={accessibilityLabel}
      aria-pressed={on}
      aria-disabled={disabled || undefined}
    >
      <span className="ds-state" data-under data-visible={(on && !disabled) || undefined} />
      <span className="ds-button__content">
        <IconSwap icon={icon} next={selectedIcon} swapped={on} />
        <span className="ds-button__label">{children}</span>
      </span>
    </button>
  );
}
