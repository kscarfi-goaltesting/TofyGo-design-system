import type { VisuallyHiddenProps as CoreVisuallyHiddenProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface VisuallyHiddenProps extends CoreVisuallyHiddenProps, WebProps<HTMLSpanElement> {}

/** `live` bölgesi sayfada boş da olsa hep durur, yazısı sonradan değişir. Yazısıyla birlikte eklenen bölge söylenmez. */
export function VisuallyHidden({ children, live, testID, className, id, ref }: VisuallyHiddenProps) {
  return (
    <span ref={ref} id={id} className={cx('tg-hidden', className)} aria-live={live} aria-atomic={live ? true : undefined} data-testid={testID}>
      {children}
    </span>
  );
}
