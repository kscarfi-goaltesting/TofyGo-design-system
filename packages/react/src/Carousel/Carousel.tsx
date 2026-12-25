import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react';
import { carouselIndexAt, CarouselTexts, commonTexts, useCarousel, useMessages, type CarouselProps as CoreCarouselProps } from '@ds/core';
import { ChevronLeftIcon, ChevronRightIcon } from '@ds/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface CarouselProps extends CoreCarouselProps, WebProps<HTMLElement> {}

/** Kaydırma bu kadar susarsa durmuş sayılır. `scrollend` her tarayıcıda yoktur. */
const STILL = 120;
/** Butonla başlatılan kayma yavaş telefonda geç başlar: ilk karesi bu kadar beklenir. */
const START = 1000;
/** Bundan çok durak varsa nokta sayılamaz, yerine "3 / 12" yazar. */
const MOST_DOTS = 8;

export function Carousel({ label, items, value, defaultValue, onChange, testID, className, id, ref }: CarouselProps) {
  const messages = useMessages(CarouselTexts);
  const common = useMessages(commonTexts);
  const reduced = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const [perView, setPerView] = useState(1);
  const { index, last, canPrevious, canNext, go } = useCarousel({ count: items.length, perView, index: value, defaultIndex: defaultValue, onIndexChange: onChange });
  /** Parmak kaydırırken önünden geçilen kart. Uygulamaya ancak durunca söylenir. */
  const [passing, setPassing] = useState<number | null>(null);
  const [news, setNews] = useState('');
  /** Her duruşta artar: uygulama değişikliği kabul etmediyse kart yerine döner. */
  const [stops, setStops] = useState(0);
  const target = useRef<number | null>(null);
  const still = useRef<ReturnType<typeof setTimeout>>(undefined);
  const placed = useRef(0);
  const at = passing ?? index;

  /** Bir karttan sıradakine kaç piksel. Kart sayısı ve kap değişince değişir, her seferinde ölçülür. */
  const stepOf = (box: HTMLElement) => {
    const [first, second] = box.children as unknown as [HTMLElement | undefined, HTMLElement | undefined];
    return first && second ? second.offsetLeft - first.offsetLeft : box.clientWidth;
  };
  const indexNow = (box: HTMLElement) => carouselIndexAt(Math.abs(box.scrollLeft), stepOf(box), items.length, perView, box.scrollWidth - box.clientWidth);

  /** Kaydırma susunca bir kez çalışır. Yeni kayma öncekinin saatini de durdurur, yoksa eski saat yeni hedefi siler. */
  const waitForRest = (after: number) => {
    clearTimeout(still.current);
    still.current = setTimeout(() => {
      const programmed = target.current !== null;
      target.current = null;
      setPassing(null);
      const box = scroller.current;
      if (programmed || !box) return;
      const now = indexNow(box);
      if (now !== index) go(now);
      setStops((count) => count + 1);
    }, after);
  };

  const place = useEffectEvent((behavior: ScrollBehavior) => {
    const box = scroller.current;
    if (!box) return;
    const left = index * stepOf(box);
    const end = box.scrollWidth - box.clientWidth;
    if (Math.abs(box.scrollLeft - Math.min(left, end)) <= 1) return;
    target.current = index;
    waitForRest(START);
    box.scrollTo({ left, behavior });
  });

  useLayoutEffect(() => {
    const box = scroller.current;
    if (!box) return;
    let width = 0;
    const measure = () => {
      if (box.clientWidth === width) return;
      width = box.clientWidth;
      const step = stepOf(box);
      const card = (box.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0;
      if (card === 0) return;
      setPerView(Math.max(1, Math.floor((width + step - card) / step)));
      // Telefon dönünce ya da gizliyken açılınca kart yerinde kalır.
      place('instant');
    };
    // Pencere tek karede daralıp eski boyuna dönerse kap değişmemiş görünür, tarayıcı ise kartı kaydırmıştır.
    const restore = () => place('instant');
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    window.addEventListener('resize', restore);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', restore);
    };
  }, [items.length]);

  useLayoutEffect(() => {
    // İlk çizimde ve sütun sayısı değişince kart yerine konur; yalnızca kart değişince kayarak gelir.
    place(placed.current === perView && !reduced ? 'smooth' : 'instant');
    placed.current = perView;
  }, [index, stops, perView, reduced]);

  useEffect(() => () => clearTimeout(still.current), []);

  const move = (to: number) => {
    setPassing(null);
    go(to);
    const next = items[to];
    if (next) setNews(`${next.label}, ${messages.position(to + 1, items.length)}`);
  };
  return (
    <section ref={ref} id={id} className={cx('ds-carousel', className)} aria-roledescription={messages.role} aria-label={label} data-testid={testID}>
      <div
        ref={scroller}
        className="ds-carousel__track"
        // Kart yalnızca yazıysa kaydırılan alana klavyeyle gelmenin başka yolu yoktur.
        tabIndex={last > 0 ? 0 : undefined}
        role="group"
        aria-label={label}
        onScroll={({ currentTarget }) => {
          if (target.current === null) setPassing(indexNow(currentTarget));
          waitForRest(STILL);
        }}
        onPointerDown={() => {
          target.current = null;
        }}
        onWheel={() => {
          target.current = null;
        }}
      >
        {items.map((item, position) => (
          <div
            key={item.id}
            className="ds-carousel__slide"
            role="group"
            aria-roledescription={messages.slide}
            aria-label={`${item.label}, ${messages.position(position + 1, items.length)}`}
            // Ucu görünen kart da kapalıdır: Tab ve ekran okuyucu yarım karta girmez.
            inert={position < index || position >= index + perView}
          >
            {item.content}
          </div>
        ))}
      </div>
      {last > 0 && (
        <div className="ds-carousel__controls">
          <IconButton icon={ChevronLeftIcon} label={common.previous} variant="secondary" shape="pill" disabled={!canPrevious} onPress={() => move(index - 1)} />
          {last < MOST_DOTS ? (
            <span className="ds-carousel__dots" aria-hidden="true">
              {Array.from({ length: last + 1 }, (_, dot) => (
                <span key={dot} className="ds-carousel__dot" data-current={dot === at || undefined} />
              ))}
            </span>
          ) : (
            <span className="ds-carousel__count" aria-hidden="true">
              {messages.short(at + 1, last + 1)}
            </span>
          )}
          <IconButton icon={ChevronRightIcon} label={common.next} variant="secondary" shape="pill" disabled={!canNext} onPress={() => move(index + 1)} />
        </div>
      )}
      <Announce text={news} />
    </section>
  );
}
