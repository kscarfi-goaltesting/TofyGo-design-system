import { useEffect, useState } from 'react';
import { systemClock, type Clock, type TimerHandle } from './clock.ts';
import { useLatest, useStore } from './machine.ts';
import { createStore, type Store } from './store.ts';

/** Süreyi durduran neden. Hepsi kalkınca süre sürer. */
export type PauseReason = 'hover' | 'focus' | 'touch' | 'hidden';

/** Sürenin durumu. Kalan süre yalnızca başlarken ve dururken yazılır; arasını çizen hareket kendisi hesaplar. */
export interface CountdownState {
  /** Son başladığı ya da durduğu anda kalan milisaniye. `null`: süre yok. */
  left: number | null;
  paused: boolean;
}

/** Durdurulup sürdürülen tek süre. */
export interface Countdown extends Pick<Store<CountdownState>, 'get' | 'subscribe'> {
  /** Baştan başlar. `null` süresizdir. `keep` dışındaki durdurma nedenleri silinir. */
  start(ms: number | null, keep?: readonly PauseReason[]): void;
  stop(): void;
  pause(reason: PauseReason): void;
  resume(reason: PauseReason): void;
}

/** Devam ederken kalan en kısa süre. Parmağını çeken kişi haberi yine okuyabilir. */
const MIN_LEFT = 2000;

export function createCountdown(onEnd: () => void, { clock = systemClock }: { clock?: Clock | undefined } = {}): Countdown {
  const store = createStore<CountdownState>({ left: null, paused: false });
  const reasons = new Set<PauseReason>();
  let timer: TimerHandle = null;
  let endsAt = 0;

  const halt = () => {
    if (timer !== null) clock.clearTimeout(timer);
    timer = null;
  };
  const run = (ms: number) => {
    halt();
    endsAt = clock.now() + ms;
    timer = clock.setTimeout(() => {
      timer = null;
      onEnd();
    }, ms);
  };
  return {
    get: store.get,
    subscribe: store.subscribe,
    start(ms, keep) {
      halt();
      if (keep) for (const reason of [...reasons]) if (!keep.includes(reason)) reasons.delete(reason);
      store.set({ left: ms, paused: reasons.size > 0 });
      if (ms !== null && reasons.size === 0) run(ms);
    },
    stop() {
      halt();
      reasons.clear();
      store.set({ left: null, paused: false });
    },
    pause(reason) {
      reasons.add(reason);
      const left = timer === null ? store.get().left : Math.max(0, endsAt - clock.now());
      halt();
      store.set({ left, paused: true });
    },
    resume(reason) {
      if (!reasons.delete(reason) || reasons.size > 0) return;
      const { left } = store.get();
      const next = left === null ? null : Math.max(MIN_LEFT, left);
      store.set({ left: next, paused: false });
      if (next !== null) run(next);
    },
  };
}

/** Bileşenin kendi süresi. Süre değişince baştan başlar, bileşen gidince biter. */
export function useCountdown(ms: number | null, onEnd: () => void): Countdown & CountdownState {
  const end = useLatest(onEnd);
  const [countdown] = useState(() => createCountdown(() => end.current()));
  useEffect(() => {
    countdown.start(ms);
    return () => countdown.stop();
  }, [countdown, ms]);
  return { ...countdown, ...useStore(countdown) };
}
