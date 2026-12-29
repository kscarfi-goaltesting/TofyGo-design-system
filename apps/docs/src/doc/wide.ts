import { useLayoutEffect, useState, type RefObject } from 'react';

/** Kap en az `from` piksel geniş mi? İlk çizimden önce ölçülür, sayfa iki kez yerleşmez. `text`: sınır yazı boyuyla birlikte büyür. */
export function useWide(box: RefObject<HTMLElement | null>, from: number, text = false): boolean {
  const [wide, setWide] = useState(false);
  useLayoutEffect(() => {
    const read = () => setWide((box.current?.clientWidth ?? 0) >= from * (text ? Number.parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 : 1));
    read();
    const observer = new ResizeObserver(read);
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, [box, from, text]);
  return wide;
}

/**
 * Bileşen kabının enini mi alıyor? İçi kap sorgusuyla ölçülen kutu ortalanınca sıfıra büzülür, okunan en onun kendi eni değildir.
 * Kap sorgusu tek başına yetmez: harf taşı gibi kendi eni olan bileşenin içinde de bulunur. Yer açılınca genişleyen akışkandır.
 */
export function isFluid(element: HTMLElement): boolean {
  if (![element, ...element.querySelectorAll('*')].some((one) => getComputedStyle(one).containerType !== 'normal')) return false;
  const width = () => element.getBoundingClientRect().width;
  const own = width();
  const before = element.style.justifySelf;
  element.style.justifySelf = 'stretch';
  const open = width();
  element.style.justifySelf = before;
  return open > own + 1;
}
