import type { FieldMessageProps as CoreFieldMessageProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { FieldMessage as Message, useStatusRules } from '../internal/field.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface FieldMessageProps extends CoreFieldMessageProps, WebProps<HTMLSpanElement> {}

/** Hazır alanların sonuç cümlesiyle aynı parçadır, gelişi ve gidişi de oradan gelir. Boşken yer tutmaz ama sayfada durur. */
export function FieldMessage({ children, status, testID, className, id, ref }: FieldMessageProps) {
  const message = [children].flat().join('');
  // Uygulama `status`u hep verir, cümle sonra gelir: boş duran parça bir sonuç göstermez.
  useStatusRules(message ? status : undefined, message);
  return <Message ref={ref} id={id} role="status" className={cx('ds-field-message', className)} message={message} status={status} data-testid={testID} />;
}
