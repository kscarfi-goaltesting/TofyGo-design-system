import type { MouseEvent } from 'react';
import { useMessages, type ButtonProps as CoreButtonProps } from '@tofygo/core';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useEffects } from '../TofyProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { useMergedRef } from '../internal/refs.ts';
import { useTrigger } from '../internal/trigger.tsx';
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
  icon,
  iconPosition = 'start',
  loading,
  loadingLabel,
  disabled,
  fullWidth,
  accessibilityLabel,
  type = 'button',
  testID,
  className,
  id,
  ref,
}: ButtonProps) {
  const trigger = useTrigger();
  const effects = useEffects();
  const messages = useMessages();
  const press = (event: MouseEvent) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    effects.sound('tap');
    effects.haptic('press');
    trigger?.onPress?.();
    onPress?.();
  };
  return (
    <>
      <button
        {...trigger?.props}
        ref={useMergedRef(ref, trigger?.ref)}
        id={id ?? trigger?.props?.id}
        type={type}
        className={cx('tg-button', className)}
        data-variant={variant}
        data-size={size}
        data-full-width={fullWidth || undefined}
        data-icon-position={iconPosition}
        data-loading={loading || undefined}
        data-testid={testID}
        aria-label={accessibilityLabel}
        aria-disabled={loading || undefined}
        disabled={disabled}
        onClick={press}
      >
        <span className="tg-button__content">
          {icon && <Icon icon={icon} tone="inherit" />}
          <span className="tg-button__label">{children}</span>
        </span>
        {/* Sürerken okunacak yazı varsa yeri baştan ayrılır; buton genişlemez. */}
        {(loading || loadingLabel) && (
          <span className="tg-button__loading" aria-hidden={!loading || undefined}>
            <Spinner size="sm" delayed={false} label="" tone="inherit" />
            {loadingLabel && <span className="tg-button__label">{loadingLabel}</span>}
          </span>
        )}
      </button>
      {loading !== undefined && (
        <span className="tg-hidden" role="status">
          {loading ? (loadingLabel ?? messages.common.loading) : ''}
        </span>
      )}
    </>
  );
}
