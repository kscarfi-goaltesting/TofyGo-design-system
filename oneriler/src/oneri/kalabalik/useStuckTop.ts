import { useLayoutEffect, useState, type RefObject } from 'react';

/** Sistemin tablosu bu enden dar kapta karta döner (`--ds-table-narrow`). */
const NARROW = 600;
/** Bundan kısa pencerede (yatay telefon, çok büyütülmüş sayfa) hiçbir şey yapışmaz. */
const SHORT = 600;

/**
 * Üstte yapışan başlık satırının ve sütun adlarının boyunu ölçer, sayfaya bildirir: klavyeyle gelinen satır onların altında kalmaz.
 * İkisi birlikte pencerenin üçte birinden yüksekse (büyük yazı) yapışmazlar. Kap dar mı, onu döndürür.
 */
export function useStuckTop(root: RefObject<HTMLElement | null>, enabled: boolean) {
  const [isTight, setTight] = useState(false);
  useLayoutEffect(() => {
    const box = root.current;
    if (!box || !enabled) return;
    const page = document.documentElement;
    const bar = box.querySelector<HTMLElement>('.on-kalabalik__bar');
    const head = box.querySelector<HTMLElement>('thead');
    const count = box.querySelector('.ds-table__top');
    let watchers: IntersectionObserver[] = [];
    const watch = (part: Element | null, options: IntersectionObserverInit, tell: (entry: IntersectionObserverEntry) => void) => {
      const watcher = new IntersectionObserver((entries) => tell(entries.at(-1)!), options);
      if (part) watcher.observe(part);
      watchers.push(watcher);
    };
    const leave = () => {
      watchers.forEach((watcher) => watcher.disconnect());
      watchers = [];
    };
    const measure = () => {
      setTight(box.offsetWidth < NARROW);
      const top = bar?.offsetHeight ?? 0;
      const all = top + (head?.offsetHeight ?? 0);
      const isLoose = innerHeight < SHORT || all > innerHeight / 3;
      box.toggleAttribute('data-loose', isLoose);
      box.style.setProperty('--_top', `${top}px`);
      const room = isLoose ? '' : `calc(${all}px + var(--ds-offset-focus) + var(--ds-line-width-focus))`;
      page.style.scrollPaddingBlockStart = room;
      // Şeridin kendi butonu o payın içindedir: payı geri almazsa ona odaklanınca sayfa boşuna kayar.
      for (const own of [bar, head]) own?.style.setProperty('--_back', room && `calc(-1 * ${room})`);
      leave();
      // Şerit tepeye değdi mi? Zeminini ancak o zaman alır, dururken altındaki açıklamayı örtmez.
      watch(bar, { rootMargin: '-1px 0px 0px', threshold: 1 }, ({ intersectionRatio }) => bar!.toggleAttribute('data-stuck', intersectionRatio < 1));
      // Tablonun üstündeki "3 rows selected" şeridin altında kaldı mı? O zaman seçimin sayısını şerit söyler.
      watch(count, { rootMargin: `-${top}px 0px 0px` }, ({ isIntersecting, boundingClientRect }) => box.toggleAttribute('data-away', !isIntersecting && boundingClientRect.top < top));
    };
    measure();
    const sizes = new ResizeObserver(measure);
    for (const part of [box, bar, head]) if (part) sizes.observe(part);
    addEventListener('resize', measure);
    return () => {
      sizes.disconnect();
      leave();
      removeEventListener('resize', measure);
      page.style.scrollPaddingBlockStart = '';
    };
  }, [root, enabled, isTight]);
  return isTight;
}
