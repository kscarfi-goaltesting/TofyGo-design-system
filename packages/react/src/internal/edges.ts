import { useEffect, useEffectEvent, useState, type RefObject } from 'react';

/** Kayan kutunun hangi ucunda devamı var? `measure`, kutunun `onScroll`'una verilir. Kutunun `scroll-padding`'i kadarı gizliyse yalnızca boşluk gizlidir, devamı sayılmaz. */
export function useEdges(view: RefObject<HTMLElement | null>, orientation: 'vertical' | 'horizontal') {
  const [edges, setEdges] = useState({ before: false, after: false });
  const measure = () => {
    const box = view.current;
    if (!box) return;
    const [at, seen, whole] = orientation === 'vertical' ? [box.scrollTop, box.clientHeight, box.scrollHeight] : [Math.abs(box.scrollLeft), box.clientWidth, box.scrollWidth];
    const { scrollPaddingBlockStart, scrollPaddingInlineStart } = getComputedStyle(box);
    const empty = Math.max(1, Number.parseFloat(orientation === 'vertical' ? scrollPaddingBlockStart : scrollPaddingInlineStart) || 0);
    const next = { before: at > empty, after: at + seen < whole - empty };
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
