import type { LabelProps as CoreLabelProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { FieldLabel } from '../internal/field.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface LabelProps extends CoreLabelProps, WebProps {}

/** Hazır alanların etiketiyle aynı parçadır. `htmlFor` verilmezse adı yalnızca yazar, kontrol onu `aria-labelledby` ile gösterir. */
export function Label({ children, htmlFor, optional, testID, className, id, ref }: LabelProps) {
  return (
    <FieldLabel ref={ref as never} id={id} htmlFor={htmlFor} optional={optional} className={cx('ds-label', className)} data-testid={testID}>
      {children}
    </FieldLabel>
  );
}
