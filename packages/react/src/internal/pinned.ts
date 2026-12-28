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

/** Parçanın içinde durduğu kutuyu başına alır: menüden açılan sayfa, öncekinin kaldığı yerden başlamaz. */
export const toTop = (part: Element) => scrollerOf(part).scrollTo({ top: 0, behavior: 'instant' });

/*
 * Aşağıdaki üçü `scrollIntoView` kullanmaz: o, çerçevede duran bir ekranla birlikte çerçevenin durduğu sayfayı da kaydırır.
 * Burada yalnızca parçanın kendi kutusu kayar.
 */
function placeIn(scroller: HTMLElement, part: Element) {
  const { top, bottom, height } = part.getBoundingClientRect();
  const { scrollPaddingBlockStart, scrollPaddingBlockEnd } = getComputedStyle(scroller);
  const start = (scroller === document.documentElement ? 0 : scroller.getBoundingClientRect().top) + (parseFloat(scrollPaddingBlockStart) || 0);
  const end = start + scroller.clientHeight - (parseFloat(scrollPaddingBlockStart) || 0) - (parseFloat(scrollPaddingBlockEnd) || 0);
  return { top, bottom, height, start, end };
}
const moveBy = (scroller: HTMLElement, by: number) => scroller.scrollTo({ top: scroller.scrollTop + by, behavior: 'instant' });

/** Başı yukarıda kalan parçayı başından gösterir, üstünde kendi `scroll-margin`'i kadar yer bırakır. Başı görünüyorsa hiçbir şey oynamaz. */
export function toStart(part: Element) {
  const scroller = scrollerOf(part);
  const { top, start } = placeIn(scroller, part);
  const above = parseFloat(getComputedStyle(part).scrollMarginBlockStart) || 0;
  if (top - above < start) moveBy(scroller, top - above - start);
}

/** Parçanın bütününü görünür yere getirir, altında `scroll-margin`'i kadar yer bırakır. Sığmayanın başı görünür. */
export function showWhole(part: Element) {
  const scroller = scrollerOf(part);
  const { top, bottom, start, end } = placeIn(scroller, part);
  const { scrollMarginBlockStart, scrollMarginBlockEnd } = getComputedStyle(part);
  const below = bottom + (parseFloat(scrollMarginBlockEnd) || 0) - end;
  const above = top - (parseFloat(scrollMarginBlockStart) || 0) - start;
  if (below > 0 || above < 0) moveBy(scroller, Math.min(Math.max(0, below), above));
}

/** Bütünüyle görünmeyen parçayı ortaya getirir. Görünüyorsa hiçbir şey oynamaz. */
export function showInMiddle(part: Element) {
  const scroller = scrollerOf(part);
  const { top, bottom, height, start, end } = placeIn(scroller, part);
  if (top < start || bottom > end) moveBy(scroller, top + height / 2 - (start + end) / 2);
}

/** Kutusu boy değiştirdikçe parçayı yine ortaya getirir: yeni açılan panel son boyunu tarayıcıya göre birkaç kare sonra bulur. Dönen işlev takibi bitirir. */
export function keepInMiddle(part: Element): () => void {
  const observer = new ResizeObserver(() => showInMiddle(part));
  observer.observe(scrollerOf(part));
  return () => observer.disconnect();
}

/**
 * Parça görünüyor mu, değiştikçe söyler. Kayan kutunun yapışkan başlığa ve çubuğa ayırdığı payın (`scroll-padding`) altında kalan
 * parça görünmez sayılır. Kendisi yapışkan bir parçanın içindeyse o pay onu örtmez.
 */
export function watchSight(part: Element, onChange: (isSeen: boolean) => void): () => void {
  const views: { root: Element | Document | null; rootMargin?: string }[] = [{ root: null }];
  let isHeld = false;
  for (let box: Element | null = part; box; box = box.parentElement) {
    const { overflowY, position, scrollPaddingBlockStart, scrollPaddingBlockEnd } = getComputedStyle(box);
    if (box !== part && (box === document.documentElement || /auto|scroll|hidden/.test(overflowY))) {
      const [start, end] = [scrollPaddingBlockStart, scrollPaddingBlockEnd].map((value) => parseFloat(value) || 0);
      if (!isHeld && (start || end)) views.push({ root: box === document.documentElement ? document : box, rootMargin: `-${start}px 0px -${end}px` });
      isHeld = false;
    }
    if (position === 'fixed') break;
    isHeld ||= position === 'sticky';
  }
  const seen = views.map(() => false);
  const watchers = views.map((view, index) => {
    const watcher = new IntersectionObserver((entries) => {
      seen[index] = entries.at(-1)?.isIntersecting ?? false;
      onChange(seen.every(Boolean));
    }, view);
    watcher.observe(part);
    return watcher;
  });
  return () => watchers.forEach((watcher) => watcher.disconnect());
}

function report(scroller: HTMLElement, bar: HTMLElement, covered: number) {
  const known = pinned.get(scroller) ?? { bars: new Map<HTMLElement, number>(), inline: scroller.style.scrollPaddingBlockEnd, base: getComputedStyle(scroller).scrollPaddingBlockEnd };
  if (covered > 0) known.bars.set(bar, covered);
  else {
    known.bars.delete(bar);
    bar.style.removeProperty('--ds-pinned');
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
  for (const own of known.bars.keys()) own.style.setProperty('--ds-pinned', `calc(-1 * ${room})`);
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
