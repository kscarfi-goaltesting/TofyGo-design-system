import { useRef } from 'react';
import type { ActionBarProps as CoreActionBarProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { usePinned } from '../internal/pinned.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ActionBarProps extends CoreActionBarProps, WebProps<HTMLDivElement> {}

export function ActionBar({ children, secondary, sticky = true, testID, className, id, ref }: ActionBarProps) {
  const bar = useRef<HTMLDivElement>(null);
  usePinned(bar, sticky);
  return (
    <div ref={useMergedRef(bar, ref)} id={id} className={cx('ds-action-bar', className)} data-sticky={sticky || undefined} data-testid={testID}>
      <div className="ds-action-bar__row">
        {secondary && <div className="ds-action-bar__secondary">{secondary}</div>}
        <div className="ds-action-bar__main">{children}</div>
      </div>
    </div>
  );
}
