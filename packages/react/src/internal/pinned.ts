import { useLayoutEffect, type RefObject } from 'react';

/** Bir kayan kutunun dibine yapışan çubuklar ve örttükleri boy. */
interface Pinned {
  bars: Map<HTMLElement, number>;
  /** Uygulamanın kendi satır içi değeri: son çubuk gidince geri konur. */
  inline: string;
  /** Uygulamanın verdiği pay. Çubuğun boyu bunun üstüne eklenir. */
  base: string;
}
const pinned = new WeakMap<HTMLElement, Pinned>();

function scrollerOf(bar: Element): HTMLElement {
  for (let box = bar.parentElement; box && box !== document.body; box = box.parentElement) if (/auto|scroll|hidden/.test(getComputedStyle(box).overflowY)) return box;
  return document.documentElement;
}

function report(scroller: HTMLElement, bar: HTMLElement, covered: number) {
  const known = pinned.get(scroller) ?? { bars: new Map<HTMLElement, number>(), inline: scroller.style.scrollPaddingBlockEnd, base: getComputedStyle(scroller).scrollPaddingBlockEnd };
  if (covered > 0) known.bars.set(bar, covered);
  else {
    known.bars.delete(bar);
    bar.style.removeProperty('--_pinned');
  }
  if (known.bars.size === 0) {
    if (pinned.delete(scroller)) scroller.style.scrollPaddingBlockEnd = known.inline;
    return;
  }
  pinned.set(scroller, known);
  // Hepsi aynı dibe yapışır, üst üste binen çubuklardan en yükseği örter. Yapışmayan kabın içindeki çubuk örtmez. Odak halkasına da yer kalır.
  const most = Math.max(...[...known.bars].map(([own, height]) => (own.closest('[data-loose]') ? 0 : height)));
  const room = `(${known.base === 'auto' ? '0px' : known.base} + ${most}px + var(--ds-offset-focus) + var(--ds-line-width-focus))`;
  scroller.style.scrollPaddingBlockEnd = `calc${room}`;
  // Çubuğun kendi butonu o payın içindedir. Payı geri vermezse tarayıcı ona odaklanınca sayfayı boşuna kaydırır (`base.css`).
  for (const own of known.bars.keys()) own.style.setProperty('--_pinned', `calc(-1 * ${room})`);
}

/**
 * Alta yapışan çubuk kendi boyunu ölçer ve kayan kutuya bildirir: Tab ile gelinen öğe çubuğun arkasında kalmaz (WCAG 2.4.11).
 * Ekranın yarısından yüksek çubuk (büyük yazı, küçük ekran) yapışmaz, `data-loose` alır ve sayfanın sonunda durur.
 * `[data-covers]`: çubuğun kökünden yukarı taşan bir parçası varsa taşan boy da örtülür. Birden çok çubuğu taşıyan kap da böyle ölçülür.
 */
export function usePinned(ref: RefObject<HTMLElement | null>, enabled = true): void {
  useLayoutEffect(() => {
    const bar = ref.current;
    if (!bar || !enabled) return;
    const scroller = scrollerOf(bar);
    const measure = () => {
      const height = bar.offsetHeight;
      const loose = height > scroller.clientHeight / 2;
      bar.toggleAttribute('data-loose', loose);
      report(scroller, bar, loose || !height ? 0 : height - Math.min(0, bar.querySelector<HTMLElement>('[data-covers]')?.offsetTop ?? 0));
    };
    measure();
    // Firefox yarısı görünen öğeye odaklanınca kaydırmaz, öğenin altı çubuğun arkasında kalır. Öbürleri kendisi kaydırır: bir kare sonra bakılınca iş kalmamıştır.
    const reveal = () =>
      requestAnimationFrame(() => {
        const focused = document.activeElement;
        if (focused?.matches(':focus-visible') && !bar.contains(focused) && scrollerOf(focused) === scroller) focused.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      });
    scroller.addEventListener('focusin', reveal);
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    if (scroller !== document.documentElement) observer.observe(scroller);
    window.addEventListener('resize', measure);
    return () => {
      scroller.removeEventListener('focusin', reveal);
      observer.disconnect();
      window.removeEventListener('resize', measure);
      report(scroller, bar, 0);
    };
  }, [ref, enabled]);
}
