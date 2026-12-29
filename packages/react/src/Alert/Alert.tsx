import type { AlertProps as CoreAlertProps } from '@ds/core';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { arriving } from '../internal/moving.ts';
import { Notice, tintOf, useNoticeText } from '../internal/notice.tsx';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface AlertProps extends CoreAlertProps, WebProps<HTMLDivElement> {}

export function Alert({ title, children, tone = 'info', variant, icon, action, live, testID, className, id, ref }: AlertProps) {
  const text = useNoticeText(tone, title, children);
  return (
    <div ref={useMergedRef(ref, live ? arriving : undefined)} id={id} className={cx('ds-alert', 'ds-wide', className)} data-tone={tone} {...tintOf(tone, variant)} data-live={live || undefined} data-testid={testID}>
      {live && <Announce text={text} urgent={tone === 'danger'} />}
      <Notice tone={tone} variant={variant} icon={icon} title={title} action={action}>
        {children}
      </Notice>
    </div>
  );
}
