import { Children, useRef } from 'react';
import { useFresh, type ActionBarProps as CoreActionBarProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { leaving } from '../internal/moving.ts';
import { usePinned } from '../internal/pinned.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ActionBarProps extends CoreActionBarProps, WebProps<HTMLDivElement> {}

export function ActionBar({ children, secondary, sticky = true, keepSpace, testID, className, id, ref }: ActionBarProps) {
  const bar = useRef<HTMLDivElement>(null);
  const root = useMergedRef(bar, ref, leaving);
  const filled = Children.toArray(children).length > 0;
  const [, fresh] = useFresh(filled);
  usePinned(bar, sticky && filled);
  // Yapılacak iş yoksa çubuk da yoktur; iş sonradan çıkınca çubuk alttan gelir.
  if (!filled) return null;
  return (
    <div ref={root} id={id} className={cx('ds-action-bar', className)} data-sticky={sticky || undefined} data-space={keepSpace || undefined} data-fresh={fresh} data-testid={testID}>
      <div className="ds-action-bar__row">
        {secondary && <div className="ds-action-bar__secondary">{secondary}</div>}
        <div className="ds-action-bar__main">{children}</div>
      </div>
    </div>
  );
}
