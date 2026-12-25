import { useLayoutEffect, useState, type RefObject } from 'react';

/** Kap en az `from` piksel geniş mi? İlk çizimden önce ölçülür, sayfa iki kez yerleşmez. */
export function useWide(box: RefObject<HTMLElement | null>, from: number): boolean {
  const [wide, setWide] = useState(false);
  useLayoutEffect(() => {
    const read = () => setWide((box.current?.clientWidth ?? 0) >= from);
    read();
    const observer = new ResizeObserver(read);
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, [box, from]);
  return wide;
}
