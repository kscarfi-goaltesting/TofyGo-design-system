import type { DividerProps as CoreDividerProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface DividerProps extends CoreDividerProps, WebProps<HTMLHRElement> {}

/** Süs olduğu için ekran okuyucudan gizlidir. Bölümün değiştiğini başlık söyler. */
export function Divider({ orientation = 'horizontal', testID, className, id, ref }: DividerProps) {
  return <hr ref={ref} id={id} className={cx('tg-divider', className)} data-orientation={orientation} data-testid={testID} aria-hidden />;
}
