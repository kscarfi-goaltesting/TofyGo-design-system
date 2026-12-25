import { commonTexts, useMessages, type ButtonProps as CoreButtonProps } from '@ds/core';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useAdultOnly, useDanger } from '../internal/adult-only.ts';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { usePill } from '../internal/pill.ts';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ButtonProps extends CoreButtonProps, WebProps<HTMLButtonElement> {
  /** Formu gönderen buton için `submit`. */
  type?: 'button' | 'submit' | 'reset' | undefined;
}

export function Button({
  children,
  onPress,
  variant = 'primary',
  size,
  shape,
  icon,
  iconPosition = 'start',
  loading,
  loadingLabel,
  disabled: off,
  fullWidth,
  accessibilityLabel,
  type = 'button',
  testID,
  className,
  id,
  ref,
}: ButtonProps) {
  const disabled = useDisabled(off);
  useAdultOnly('xs', size === 'xs');
  useDanger(variant === 'danger', icon);
  const messages = useMessages(commonTexts);
  const main = variant === 'primary' || variant === 'accent';
  const { props, presses } = usePress({ onPress, inactive: disabled || loading, sound: main ? 'button' : 'tap', haptic: main ? 'press' : 'tap', ref, id });
  const glyph = icon && <Icon icon={icon} tone="inherit" playKey={presses} />;
  return (
    <>
      <button
        {...props}
        type={type}
        className={cx('ds-button ds-press', usePill(shape), className)}
        data-variant={variant}
        data-size={size}
        data-full-width={fullWidth || undefined}
        data-loading={loading || undefined}
        data-disabled={disabled || undefined}
        data-testid={testID}
        aria-label={accessibilityLabel}
        aria-disabled={disabled || loading || undefined}
      >
        <span className="ds-button__content" aria-hidden={(loading && !!loadingLabel) || undefined}>
          {iconPosition === 'start' && glyph}
          <span className="ds-button__label">{children}</span>
          {iconPosition === 'end' && glyph}
        </span>
        {/* Sürerken okunacak yazı varsa yeri baştan ayrılır; buton genişlemez. */}
        {(loading || loadingLabel) && (
          <span className="ds-button__loading" aria-hidden={!(loading && loadingLabel) || undefined}>
            <span className="ds-button__spinner">{loading && <Spinner size="sm" delayed={false} label="" tone="inherit" />}</span>
            {loadingLabel && <span className="ds-button__label">{loadingLabel}</span>}
          </span>
        )}
      </button>
      {loading !== undefined && (
        <span className="ds-hidden" role="status">
          {loading ? (loadingLabel ?? messages.loading) : ''}
        </span>
      )}
    </>
  );
}
