import { useEffect, useEffectEvent, useState, type RefObject } from 'react';

/** Kayan kutunun hangi ucunda devamı var? `measure`, kutunun `onScroll`'una verilir. */
export function useEdges(view: RefObject<HTMLElement | null>, orientation: 'vertical' | 'horizontal') {
  const [edges, setEdges] = useState({ before: false, after: false });
  const measure = () => {
    const box = view.current;
    if (!box) return;
    const [at, seen, whole] = orientation === 'vertical' ? [box.scrollTop, box.clientHeight, box.scrollHeight] : [Math.abs(box.scrollLeft), box.clientWidth, box.scrollWidth];
    const next = { before: at > 1, after: at + seen < whole - 1 };
    setEdges((last) => (last.before === next.before && last.after === next.after ? last : next));
  };
  const resized = useEffectEvent(measure);
  useEffect(() => {
    const box = view.current;
    if (!box) return;
    const observer = new ResizeObserver(() => resized());
    observer.observe(box);
    if (box.firstElementChild) observer.observe(box.firstElementChild);
    return () => observer.disconnect();
  }, [view, orientation]);
  return { ...edges, scrolls: edges.before || edges.after, measure };
}
