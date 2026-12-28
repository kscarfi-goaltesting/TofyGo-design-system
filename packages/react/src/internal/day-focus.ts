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
    // Odak bu günden ayrılınca takip biter: sonrasında sayfayı kişi kaydırır.
    const stop = keepInMiddle(day);
    day.addEventListener('blur', stop, { once: true });
    return () => {
      day.removeEventListener('blur', stop);
      stop();
    };
  }, [calendar, preview]);
}
