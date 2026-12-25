import type { IconButtonProps as CoreIconButtonProps } from '@ds/core';
import { commonTexts, useGroupSize, useMessages } from '@ds/core';
import { ButtonIcon } from '../Button/ButtonIcon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { usePill } from '../internal/pill.ts';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface IconButtonProps extends CoreIconButtonProps, WebProps<HTMLButtonElement> {}

export function IconButton({
  icon,
  label,
  onPress,
  variant = 'quiet',
  size: own,
  shape,
  selected,
  selectedIcon,
  playing,
  loading,
  moment = 'tap',
  disabled: off,
  testID,
  className,
  id,
  ref,
}: IconButtonProps) {
  const disabled = useDisabled(off);
  const size = useGroupSize(own);
  useAdultOnly('xs', size === 'xs');
  useAdultOnly('danger', variant === 'danger');
  const messages = useMessages(commonTexts);
  const { props, presses } = usePress({ onPress, inactive: disabled || loading, moment, ref, id });
  return (
    <>
      <button
        {...props}
        type="button"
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
        {loading ? <Spinner size="sm" delayed={false} label="" tone="inherit" /> : <ButtonIcon icon={(selected && selectedIcon) || icon} playing={playing} presses={presses} />}
      </button>
      {loading !== undefined && (
        <span className="ds-hidden" role="status">
          {loading ? messages.loading : ''}
        </span>
      )}
    </>
  );
}
