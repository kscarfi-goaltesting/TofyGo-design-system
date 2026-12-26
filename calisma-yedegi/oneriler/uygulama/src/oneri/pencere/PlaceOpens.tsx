import { useEffectEvent, useLayoutEffect, useRef, type ReactNode } from 'react';
import { useScreens } from '@ds/core';
import { useMoment, useReducedMotion } from '@ds/ui';

/** `--ds-motion-…` belirtecinin süresi ve eğrisi. */
const token = (name: string): { duration: number; easing: string } => {
  const value = getComputedStyle(document.querySelector('.ds-root')!).getPropertyValue(`--ds-motion-${name}`);
  const [, time = '0', unit = 's', easing = 'ease'] = /([\d.]+)(m?s)\s*(cubic-bezier\([^)]*\))?/.exec(value) ?? [];
  return { duration: Number(time) * (unit === 's' ? 1000 : 1), easing: easing ?? 'ease' };
};

export interface PlaceOpensProps {
  /** Değişince şehre gidilir. */
  screenKey: string;
  children: ReactNode;
}

/**
 * Pasaporttaki boş yerin patisi, şehrin penceresine büyür. İkisi aynı biçimdir (`emblemShape`), arada yalnızca yer, boy ve eğim değişir.
 * Azaltılmış harekette ve ekranda boş yer yokken yalnızca belirme kalır.
 */
export function PlaceOpens({ screenKey, children }: PlaceOpensProps) {
  const moment = useMoment();
  const reduced = useReducedMotion();
  const { now, leaving, run, playing, end } = useScreens({ screenKey, children, kind: 'city' });
  const next = useRef<HTMLDivElement>(null);
  const old = useRef<HTMLDivElement>(null);

  const open = useEffectEvent((): Animation[] => {
    const [page, screen] = [old.current!, next.current!];
    const place = page.querySelector<SVGSVGElement>('.ds-stamp[data-state="empty"] .ds-emblem');
    const door = screen.querySelector<HTMLElement>('.ds-city-window');
    const small = place?.getBoundingClientRect();
    // Yeni ekran başından görünür. Eski sayfa kaydırılmışsa sönerken olduğu yerde kalır.
    page.style.translate = `0 ${page.getBoundingClientRect().top}px`;
    page.style.blockSize = '100dvh';
    document.documentElement.scrollTo({ top: 0, behavior: 'instant' });

    const all = [page.animate({ opacity: [1, 0] }, { ...token(reduced ? 'reduced' : 'state'), fill: 'forwards' })];
    if (reduced || !place || !small || !door) return all;
    const grow = token('open');
    const [scene, tilt] = [door.querySelector('.ds-city-window__scene')!, getComputedStyle(place.closest('.ds-stamp__body')!).rotate];
    const [large, box] = [scene.getBoundingClientRect(), door.getBoundingClientRect()];
    const [x, y] = [large.x + large.width / 2, large.y + large.height / 2];
    door.style.transformOrigin = `${x - box.x}px ${y - box.y}px`;
    all.push(
      door.animate(
        { transform: [`translate(${small.x + small.width / 2 - x}px, ${small.y + small.height / 2 - y}px) rotate(${tilt === 'none' ? '0deg' : tilt}) scale(${parseFloat(getComputedStyle(place).width) / large.width})`, 'none'] },
        { ...grow, fill: 'backwards' },
      ),
    );
    // Söz, pencere yerine yaklaşınca belirir ve onunla aynı anda biter: bütün geçiş ekran bütçesindedir.
    const fade = token('fade');
    for (const word of screen.querySelectorAll('.on-pencere__soz')) all.push(word.animate({ opacity: [0, 1] }, { ...fade, delay: grow.duration - fade.duration, fill: 'backwards' }));
    return all;
  });
  const arrive = useEffectEvent(() => {
    moment('screen-change');
    const goal = next.current!.querySelector<HTMLElement>('h1');
    goal?.setAttribute('tabindex', '-1');
    goal?.focus({ preventScroll: true });
  });
  const stop = useEffectEvent(end);

  useLayoutEffect(() => {
    if (!playing) return;
    const all = open();
    arrive();
    let live = true;
    void Promise.all(all.map((part) => part.finished)).then(
      () => live && stop(),
      () => {},
    );
    // Dokunuş hareketi keser: şehir hemen gelir.
    const life = new AbortController();
    for (const name of ['pointerdown', 'keydown']) window.addEventListener(name, () => stop(), { capture: true, signal: life.signal });
    return () => {
      live = false;
      life.abort();
      all.forEach((part) => part.cancel());
    };
  }, [run, playing]);

  return (
    <div className="on-pencere" data-playing={playing || undefined}>
      <div key={now.key} ref={next} className="on-pencere__ekran">
        {now.children}
      </div>
      {leaving && (
        <div key={leaving.key} ref={old} className="on-pencere__ekran on-pencere__eski" inert aria-hidden="true">
          {leaving.children}
        </div>
      )}
    </div>
  );
}
