import { useLayoutEffect, useState, type RefObject } from 'react';

/** Kap, adı verilen ölçü token'ından dar mı? Ekran çizilmeden bir kez, sonra kap değiştikçe bakılır. */
export function useNarrowBox(root: RefObject<HTMLElement | null>, token: string): boolean {
  const [narrow, setNarrow] = useState(false);
  useLayoutEffect(() => {
    const box = root.current;
    if (!box) return;
    const measure = () => {
      if (box.offsetWidth > 0) setNarrow(box.offsetWidth < parseFloat(getComputedStyle(box).getPropertyValue(token)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [root, token]);
  return narrow;
}
