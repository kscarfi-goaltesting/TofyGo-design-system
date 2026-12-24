import type { DialogProps as CoreDialogProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import { ModalLayer } from '../internal/overlay.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface DialogProps extends CoreDialogProps, WebProps<HTMLElement> {}

export function Dialog({ size = 'md', className, ...props }: DialogProps) {
  return <ModalLayer {...props} form="window" size={size} className={cx('tg-dialog', className)} />;
}
