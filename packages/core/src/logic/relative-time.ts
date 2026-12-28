import { useSyncExternalStore } from 'react';
import { relativeDay, timeString, today, type DayString, type TimeString } from './date-time.ts';
import { warnOnce } from './dev.ts';

/** Bir an: `Date`, milisaniye ya da ISO metni. */
export type Instant = Date | number | string;

/** Anı `Date` yapar. Okunamayan metin geliştiriciye söylenir. */
export function instantOf(value: Instant): Date {
  const date = value instanceof Date ? value : new Date(value);
  warnOnce(Number.isNaN(date.getTime()) && `instant:${String(value)}`, `"${String(value)}" bir an olarak okunamadı. ISO metni ver: 2026-12-25T17:40:00Z.`);
  return date;
}

/** Anın sözle yeri. Yakın olan dakikayla, dün ve yarın adıyla, uzak olan tarihle söylenir. */
export type RelativeTime =
  | { kind: 'now' }
  | { kind: 'minutes'; count: number }
  | { kind: 'near'; day: 'today' | 'yesterday' | 'tomorrow'; time: TimeString }
  | { kind: 'date'; day: DayString; time: TimeString };

const MINUTE = 60_000;

/** Anı `now`'a göre yerleştirir. Gün, cihazın bulunduğu yerin günüdür. */
export function relativeTime(at: Date, now: Date): RelativeTime {
  const passed = now.getTime() - at.getTime();
  if (Math.abs(passed) < MINUTE) return { kind: 'now' };
  if (passed > 0 && passed < 60 * MINUTE) return { kind: 'minutes', count: Math.floor(passed / MINUTE) };
  const time = timeString(at.getHours(), at.getMinutes());
  const day = relativeDay(today(at), today(now));
  return day === 'other' ? { kind: 'date', day: today(at), time } : { kind: 'near', day, time };
}

// Bütün anlar tek saatten tazelenir: yüz satırlık listede yüz zamanlayıcı kurulmaz.
const listeners = new Set<() => void>();
let shown = Date.now();
let ticking: ReturnType<typeof setInterval> | undefined;
const tick = () => {
  shown = Date.now();
  for (const listener of listeners) listener();
};
const listen = (listener: () => void) => {
  if (listeners.size === 0) {
    shown = Date.now();
    ticking = setInterval(tick, MINUTE);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) clearInterval(ticking);
  };
};
/** Kimse dinlemezken saat durur. Geç açılan ekran bir dakikadan eski anı yazmasın diye burada ilerler. */
const read = () => {
  if (listeners.size === 0 && Math.abs(Date.now() - shown) >= MINUTE) shown = Date.now();
  return shown;
};
const still = () => () => {};

/** Şimdiki an, dakikada bir tazelenir. `live` kapalıysa durur: günü ya da saati yazan metin değişmez. */
export const useNow = (live = true): number => useSyncExternalStore(live ? listen : still, read, read);
