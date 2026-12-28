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
/** Parça kutunun görünen yerine göre nerede? `above` eksiyse başı, `below` artıysa sonu görünmüyor; kendi `scroll-margin`'i (odak halkası) da sayılır. */
function placeIn(scroller: HTMLElement, part: Element) {
  const box = scroller === document.documentElement ? { top: 0, height: 0 } : scroller.getBoundingClientRect();
  // Açılırken küçük duran panel, varacağı boyda ölçülür.
  const scale = box.height / scroller.offsetHeight || 1;
  const [top, bottom] = (['top', 'bottom'] as const).map((side) => (part.getBoundingClientRect()[side] - box.top) / scale) as [number, number];
  const { scrollPaddingBlockStart, scrollPaddingBlockEnd } = getComputedStyle(scroller);
  const { scrollMarginBlockStart, scrollMarginBlockEnd } = getComputedStyle(part);
  const px = (value: string) => parseFloat(value) || 0;
  const start = px(scrollPaddingBlockStart);
  const end = scroller.clientHeight - px(scrollPaddingBlockEnd);
  return { above: top - px(scrollMarginBlockStart) - start, below: bottom + px(scrollMarginBlockEnd) - end, middle: (top + bottom - start - end) / 2 };
}
const moveBy = (scroller: HTMLElement, by: number) => scroller.scrollTo({ top: scroller.scrollTop + by, behavior: 'instant' });

/**
 * Başı yukarıda kalan parçayı başından gösterir, üstünde kendi `scroll-margin`'i kadar yer bırakır. Başı görünüyorsa hiçbir şey oynamaz.
 * `along`: kutu bu hareketle birlikte, onun eğrisiyle kayar. Boyu değişen parçanın başı sonunda sıçrayarak gelmez.
 */
export function toStart(part: Element, along?: Animation) {
  const scroller = scrollerOf(part);
  const { above } = placeIn(scroller, part);
  if (above >= 0) return;
  const from = scroller.scrollTop;
  const step = () => {
    // Yarıda kesilen hareket kutuyu da bırakır: yenisi bulunduğu yerden alır.
    if (along?.playState === 'idle') return;
    const progress = along?.effect?.getComputedTiming().progress ?? 1;
    scroller.scrollTo({ top: from + above * progress, behavior: 'instant' });
    // eslint-disable-next-line ds/motion-properties -- kaydırma CSS ile başka bir öğenin hareketine bağlanamaz; süre ve eğri yine tokendandır
    if (along?.playState === 'running') requestAnimationFrame(step);
  };
  step();
}

/** Parçanın bütününü görünür yere getirir, altında `scroll-margin`'i kadar yer bırakır. Sığmayanın başı görünür. */
export function showWhole(part: Element) {
  const scroller = scrollerOf(part);
  const { above, below } = placeIn(scroller, part);
  if (below > 0 || above < 0) moveBy(scroller, Math.min(Math.max(0, below), above));
}

/** Kendisi ya da odak halkası bütünüyle görünmeyen parçayı ortaya getirir. Görünüyorsa hiçbir şey oynamaz. */
export function showInMiddle(part: Element) {
  const scroller = scrollerOf(part);
  const { above, below, middle } = placeIn(scroller, part);
  if (above < 0 || below > 0) moveBy(scroller, middle);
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
