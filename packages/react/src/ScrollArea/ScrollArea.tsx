import { useRef } from 'react';
import type { ScrollAreaProps as CoreScrollAreaProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import { useEdges } from '../internal/edges.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ScrollAreaProps extends CoreScrollAreaProps, WebProps<HTMLDivElement> {}

export function ScrollArea({ children, label, orientation = 'vertical', maxHeight = 'md', testID, className, id, ref }: ScrollAreaProps) {
  const view = useRef<HTMLDivElement>(null);
  const { before, after, scrolls, measure } = useEdges(view, orientation);
  return (
    <div ref={ref} id={id} className={cx('tg-scroll-area', className)} data-orientation={orientation} data-height={maxHeight} data-testid={testID}>
      {/* Kayan bölge klavyeyle de kayabilmeli: Tab ile gelinir, ok tuşlarıyla kayar. Kaymıyorsa durak olmaz. */}
      <div ref={view} className="tg-scroll-area__view" role="group" aria-label={label} tabIndex={scrolls ? 0 : undefined} onScroll={measure}>
        <div className="tg-scroll-area__content">{children}</div>
      </div>
      <span className="tg-scroll-area__edge" data-at="start" data-visible={before || undefined} />
      <span className="tg-scroll-area__edge" data-at="end" data-visible={after || undefined} />
    </div>
  );
}
