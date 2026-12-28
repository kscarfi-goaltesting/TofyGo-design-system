import type { HintTextProps as CoreHintTextProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface HintTextProps extends CoreHintTextProps, WebProps<HTMLParagraphElement> {}

/** Yazısı `internal/field.css` içinde, hazır alanların açıklamasıyla birliktedir. */
export function HintText({ children, testID, className, id, ref }: HintTextProps) {
  return (
    <p ref={ref} id={id} className={cx('ds-hint-text', className)} data-testid={testID}>
      {children}
    </p>
  );
}
