import { useLayoutEffect, useState, type RefObject } from 'react';

/** Eşik: tek bir ölçü token'ı ya da birkaçından hesap. Hesap modülün başında durur, her çizimde yeniden kurulmaz. */
type Limit = string | ((read: (token: string) => number) => number);

/** Yedi gün kutusunun, kabın iki yanına taşabildiği payla birlikte sığdığı en dar kap. Bütün takvimler buna bakar. */
export const weekWidth: Limit = (read) => 7 * read('--ds-calendar-day-md') - 2 * read('--ds-calendar-overhang');

/** Kap eşikten dar mı? Ekran çizilmeden bir kez, sonra kap değiştikçe bakılır. */
export function useNarrowBox(root: RefObject<HTMLElement | null>, limit: Limit): boolean {
  const [narrow, setNarrow] = useState(false);
  useLayoutEffect(() => {
    const box = root.current;
    if (!box) return;
    const measure = () => {
      if (box.offsetWidth === 0) return;
      const style = getComputedStyle(box);
      const read = (token: string) => parseFloat(style.getPropertyValue(token));
      setNarrow(box.offsetWidth < (typeof limit === 'string' ? read(limit) : limit(read)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [root, limit]);
  return narrow;
}
