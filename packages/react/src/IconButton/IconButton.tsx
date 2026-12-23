import type { MouseEvent } from 'react';
import { useEffects } from '../TofyProvider/context.ts';
import { useMessages, type IconButtonProps as CoreIconButtonProps } from '@tofygo/core';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { cx } from '../internal/cx.ts';
import { useMergedRef } from '../internal/refs.ts';
import { useTrigger } from '../internal/trigger.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface IconButtonProps extends CoreIconButtonProps, WebProps<HTMLButtonElement> {
  type?: 'button' | 'submit' | 'reset' | undefined;
}

export function IconButton({
  icon,
  label,
  onPress,
  variant = 'quiet',
  size,
  round,
  selected,
  selectedIcon,
  playing,
  loading,
  disabled,
  type = 'button',
  testID,
  className,
  id,
  ref,
}: IconButtonProps) {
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
    <button
      {...trigger?.props}
      ref={useMergedRef(ref, trigger?.ref)}
      id={id ?? trigger?.props?.id}
      type={type}
      className={cx('tg-icon-button', className)}
      data-variant={variant}
      data-size={size}
      data-round={round || undefined}
      data-selected={selected || undefined}
      data-testid={testID}
      aria-label={label}
      aria-pressed={selected}
      aria-disabled={loading || undefined}
      disabled={disabled}
      onClick={press}
    >
      {loading ? <Spinner size="sm" delayed={false} label={messages.common.loading} /> : <Icon icon={(selected && selectedIcon) || icon} tone="inherit" playing={playing} />}
    </button>
  );
}
