import { useEffect, useRef, useState } from 'react';
import type { ScrollAreaProps as CoreScrollAreaProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ScrollAreaProps extends CoreScrollAreaProps, WebProps<HTMLDivElement> {}

export function ScrollArea({ children, label, orientation = 'vertical', maxHeight = 'md', testID, className, id, ref }: ScrollAreaProps) {
  const view = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ before: false, after: false });

  const measure = () => {
    const box = view.current;
    if (!box) return;
    const [at, seen, whole] = orientation === 'vertical' ? [box.scrollTop, box.clientHeight, box.scrollHeight] : [Math.abs(box.scrollLeft), box.clientWidth, box.scrollWidth];
    const next = { before: at > 1, after: at + seen < whole - 1 };
    setEdges((last) => (last.before === next.before && last.after === next.after ? last : next));
  };

  useEffect(() => {
    const box = view.current;
    if (!box) return;
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    if (box.firstElementChild) observer.observe(box.firstElementChild);
    return () => observer.disconnect();
    // `measure` yalnızca `orientation` ile değişir.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orientation]);

  const scrolls = edges.before || edges.after;
  return (
    <div ref={ref} id={id} className={cx('tg-scroll-area', className)} data-orientation={orientation} data-height={maxHeight} data-testid={testID}>
      {/* Kayan bölge klavyeyle de kayabilmeli: Tab ile gelinir, ok tuşlarıyla kayar. Kaymıyorsa durak olmaz. */}
      <div ref={view} className="tg-scroll-area__view" role="group" aria-label={label} tabIndex={scrolls ? 0 : undefined} onScroll={measure}>
        <div className="tg-scroll-area__content">{children}</div>
      </div>
      <span className="tg-scroll-area__edge" data-at="start" data-visible={edges.before || undefined} />
      <span className="tg-scroll-area__edge" data-at="end" data-visible={edges.after || undefined} />
    </div>
  );
}
