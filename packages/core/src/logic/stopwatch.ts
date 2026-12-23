import { useEffect, useRef, useState } from 'react';
import { systemClock, type Clock } from './clock.ts';

/** İleri sayan süre. Geri sayım yoktur. */
export interface StopwatchState {
  /** Son başlatmadan önce biriken süre, milisaniye. */
  elapsed: number;
  /** Çalışıyorsa başladığı an. */
  startedAt: number | null;
}

/** Süreyi başlatır. Zaten çalışıyorsa bir şey değişmez. */
export function startWatch(state: StopwatchState, now: number): StopwatchState {
  return state.startedAt === null ? { ...state, startedAt: now } : state;
}

/** Süreyi durdurur, biriken süre kalır. */
export function stopWatch(state: StopwatchState, now: number): StopwatchState {
  return state.startedAt === null ? state : { elapsed: readWatch(state, now), startedAt: null };
}

/** O ana kadar geçen süre. Saat geri alınsa bile azalmaz. */
export function readWatch(state: StopwatchState, now: number): number {
  return state.elapsed + (state.startedAt === null ? 0 : Math.max(0, now - state.startedAt));
}

/** Geçen saniye. `running` yanlış olunca durur, sıfırlanmaz. */
export function useStopwatch(options: { running: boolean; clock?: Clock | undefined }): number {
  const { running, clock = systemClock } = options;
  const [seconds, setSeconds] = useState(0);
  const watch = useRef<StopwatchState>({ elapsed: 0, startedAt: null });
  useEffect(() => {
    if (!running) return;
    watch.current = startWatch(watch.current, clock.now());
    let timer: unknown;
    const tick = () => {
      const elapsed = readWatch(watch.current, clock.now());
      setSeconds((shown) => Math.max(shown, Math.floor(elapsed / 1000)));
      timer = clock.setTimeout(tick, 1000 - (elapsed % 1000));
    };
    timer = clock.setTimeout(tick, 1000 - (watch.current.elapsed % 1000));
    return () => {
      clock.clearTimeout(timer);
      watch.current = stopWatch(watch.current, clock.now());
    };
  }, [running, clock]);
  return seconds;
}
