import type { IconButtonProps as CoreIconButtonProps } from '@ds/core';
import { commonTexts, useMessages } from '@ds/core';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { usePill } from '../internal/pill.ts';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface IconButtonProps extends CoreIconButtonProps, WebProps<HTMLButtonElement> {
  /** Formu gönderen buton için `submit`. */
  type?: 'button' | 'submit' | 'reset' | undefined;
}

export function IconButton({
  icon,
  label,
  onPress,
  variant = 'quiet',
  size,
  shape,
  selected,
  selectedIcon,
  playing,
  loading,
  sound,
  disabled: off,
  type = 'button',
  testID,
  className,
  id,
  ref,
}: IconButtonProps) {
  const disabled = useDisabled(off);
  useAdultOnly('xs', size === 'xs');
  useAdultOnly('danger', variant === 'danger');
  const messages = useMessages(commonTexts);
  const { props, presses } = usePress({ onPress, inactive: disabled || loading, sound, ref, id });
  return (
    <>
      <button
        {...props}
        type={type}
        className={cx('ds-icon-button ds-press', usePill(shape), className)}
        data-variant={variant}
        data-size={size}
        data-selected={selected || undefined}
        data-loading={loading || undefined}
        data-disabled={disabled || undefined}
        data-testid={testID}
        aria-label={label}
        aria-pressed={selected}
        aria-disabled={disabled || loading || undefined}
      >
        {loading ? <Spinner size="sm" delayed={false} label="" tone="inherit" /> : <Icon icon={(selected && selectedIcon) || icon} tone="inherit" playing={playing} playKey={presses} />}
      </button>
      {loading !== undefined && (
        <span className="ds-hidden" role="status">
          {loading ? messages.loading : ''}
        </span>
      )}
    </>
  );
}
