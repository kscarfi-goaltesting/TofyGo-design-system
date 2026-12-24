import type { SheetProps as CoreSheetProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import { ModalLayer } from '../internal/overlay.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface SheetProps extends CoreSheetProps, WebProps<HTMLElement> {}

export function Sheet({ size = 'lg', className, ...props }: SheetProps) {
  return <ModalLayer {...props} form="sheet" size={size} className={cx('tg-sheet', className)} />;
}
