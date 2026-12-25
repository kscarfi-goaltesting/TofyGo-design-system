import { use, type MouseEvent } from 'react';
import { SkipLinkTexts, useMessages, type SkipLinkProps as CoreSkipLinkProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { usePill } from '../internal/pill.ts';
import { PreviewContext } from '../internal/preview.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface SkipLinkProps extends CoreSkipLinkProps, WebProps<HTMLAnchorElement> {}

/** Odağı içeriğe taşır. Adresteki `#` değişmez: sayfaları `#` ile gezen uygulamada da çalışır. */
function moveTo(event: MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById(decodeURIComponent(event.currentTarget.hash.slice(1)));
  if (!target) return;
  event.preventDefault();
  if (target.tabIndex < 0 && !target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus();
}

export function SkipLink({ href, children, testID, className, id, ref }: SkipLinkProps) {
  const messages = useMessages(SkipLinkTexts);
  const preview = use(PreviewContext);
  return (
    <a ref={ref} id={id} href={href} className={cx('ds-skip-link', usePill(), className)} data-preview={preview || undefined} data-testid={testID} onClick={moveTo}>
      {children ?? messages.content}
    </a>
  );
}
