import { useEffect, useEffectEvent, useLayoutEffect, useRef } from 'react';
import { cx } from './cx.ts';
import { useReducedMotion } from './reduced-motion.ts';

export interface SlideProps {
  /** Seçili öğenin kimliği. Zemin yalnızca bu değişince kayar. */
  at: string | undefined;
  className?: string | undefined;
}

/** Uç ile gövde bu kadar üst üste biner: kayarken arada çizgi görünmesin. */
const overlap = 1;

/** Öğenin kaptaki yeri. `offsetLeft` toplanır, çünkü basılı öğenin inişi (`transform`) ölçüye karışmamalı. */
export function boxIn(host: Element, item: HTMLElement) {
  let [x, y] = [0, 0];
  for (let node: Element | null = item; node instanceof HTMLElement && node !== host; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y, width: item.offsetWidth, height: item.offsetHeight };
}

/**
 * Kayan seçim zemini: SegmentedControl, Tabs ve NavigationBar. Konumlu bir kabın doğrudan çocuğudur,
 * orada `data-selected` taşıyan öğenin arkasına geçer. Öğenin yalnızca bir parçasına oturacaksa o parçaya `data-slide` yazılır.
 * İki uç ve bir gövdeden oluşur: öğeler farklı genişlikteyse yalnızca gövde uzar. Köşe ve kenar bozulmaz, genişlik canlanmaz.
 * İlk çizimde ve kap genişleyince kaymaz, doğrudan yerine oturur.
 */
export function Slide({ at, className }: SlideProps) {
  const root = useRef<HTMLSpanElement>(null);
  const last = useRef<{ slide: Element; at: string | undefined; box: string } | null>(null);
  const reduced = useReducedMotion();

  const place = () => {
    const slide = root.current;
    const item = slide?.parentElement?.querySelector<HTMLElement>('[data-selected]');
    if (!slide || !item) {
      last.current = null;
      slide?.removeAttribute('data-placed');
      return;
    }
    const { x, y, width, height } = boxIn(slide.parentElement!, item.querySelector<HTMLElement>('[data-slide]') ?? item);
    // Kapalı bir bölümün içindeyken ölçü yoktur; bölüm açılınca gözlemci yeniden çağırır.
    if (width === 0) return;
    const box = [x, y, width, height].join();
    const moved = last.current !== null && last.current.at !== at;
    if (!moved && last.current?.slide === slide && last.current.box === box) return;
    last.current = { slide, at, box };

    const [start, body, end] = slide.querySelectorAll<HTMLElement>('.ds-slide__part');
    const cap = start!.offsetWidth;
    slide.toggleAttribute('data-moving', moved);
    slide.setAttribute('data-placed', '');
    slide.style.setProperty('--_slide-height', `${height}px`);
    start!.style.transform = `translate(${x}px, ${y}px)`;
    body!.style.transform = `translate(${x + cap - overlap}px, ${y}px) scaleX(${(width - 2 * (cap - overlap)) / body!.offsetWidth})`;
    end!.style.transform = `translate(${x + width - cap}px, ${y}px)`;
  };

  // Her çizimde bakılır: yazı ya da seçenek değiştiyse öğenin yeri de değişmiştir. Yeri aynıysa hiçbir şey yazmaz.
  useLayoutEffect(place);

  const resized = useEffectEvent(place);
  useEffect(() => {
    const host = root.current?.parentElement;
    if (!host) return;
    const observer = new ResizeObserver(() => resized());
    observer.observe(host);
    // Kabın boyu sabitken de komşular genişleyip öğeyi itebilir: örneğin yazı tipi sonradan gelince.
    for (const node of host.querySelector('[data-selected]')?.parentElement?.children ?? []) observer.observe(node);
    return () => observer.disconnect();
  }, [at, reduced]);

  return (
    // Azaltılmış harekette kaymaz: `key` ile yeniden doğar ve yeni yerinde belirir.
    <span key={reduced ? at : undefined} ref={root} className={cx('ds-slide', className)} data-reduced={reduced || undefined} aria-hidden="true">
      <span className="ds-slide__part" />
      <span className="ds-slide__part" />
      <span className="ds-slide__part" />
    </span>
  );
}
