import { use, useEffect, type RefObject } from 'react';
import { keepInMiddle } from './pinned.ts';
import { PreviewContext } from './preview.ts';

/** Takvim açılınca odak seçili güne geçer: ok tuşları hemen çalışır. Takvimin sığmadığı alçak ekranda panel o güne kayar. */
export function useDayFocus(calendar: RefObject<HTMLElement | null>) {
  const preview = use(PreviewContext);
  useEffect(() => {
    const day = preview ? null : calendar.current?.querySelector<HTMLElement>('.ds-calendar__day[tabindex="0"]');
    if (!day) return;
    day.focus({ preventScroll: true });
    const stop = keepInMiddle(day);
    // İlk tuşta ya da dokunuşta takip biter: sonrasında paneli kişi kaydırır.
    const hands = ['keydown', 'pointerdown', 'wheel'];
    for (const hand of hands) document.addEventListener(hand, stop, true);
    return () => {
      for (const hand of hands) document.removeEventListener(hand, stop, true);
      stop();
    };
  }, [calendar, preview]);
}
