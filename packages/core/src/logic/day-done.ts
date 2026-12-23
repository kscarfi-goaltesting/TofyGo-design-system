import { useEffect } from 'react';
import { systemClock, type Clock } from './clock.ts';
import { useMachine, type MachineSpec } from './machine.ts';

/** Mola süresinin sınırları, dakika. Süreyi ebeveyn değiştirir. */
export const breakMinutes = { default: 20, min: 5, max: 60, step: 5 } as const;

/** Günün durumu. */
export interface DayDoneState {
  /**
   * `playing`: oynuyor. `due`: mola vakti geldi, görevin bitmesi bekleniyor.
   * `break`: mola ekranı açık. `done`: bugünlük bitti.
   */
  phase: 'playing' | 'due' | 'break' | 'done';
  /** Son moladan beri oynanan süre, milisaniye. */
  played: number;
}

/** Günde olabilecekler. `pause`: görev bitti, araya girilebilir. */
export type DayDoneEvent = { type: 'play'; ms: number } | { type: 'pause' } | { type: 'continue' } | { type: 'finish' };

/** Mola önerisi. Görevin ortasında çıkmaz; görev bitince sakince gelir. */
export function dayDone(minutes: number = breakMinutes.default): MachineSpec<DayDoneState, DayDoneEvent> {
  const limit = Math.max(1, minutes) * 60_000;
  return {
    initial: { phase: 'playing', played: 0 },
    reduce(state, event) {
      switch (event.type) {
        case 'play': {
          if (state.phase !== 'playing' || event.ms <= 0) return state;
          const played = state.played + event.ms;
          return { phase: played >= limit ? 'due' : 'playing', played };
        }
        case 'pause':
          return state.phase === 'due' ? { ...state, phase: 'break' } : state;
        case 'continue':
          return state.phase === 'break' || state.phase === 'due' ? { phase: 'playing', played: 0 } : state;
        case 'finish':
          return state.phase === 'done' ? state : { ...state, phase: 'done' };
      }
    },
  };
}

/** `useDayDone` ayarları. */
export interface DayDoneOptions {
  /** Moladan önceki dakika; ebeveynin ayarından gelir. */
  minutes?: number | undefined;
  /** Çocuk şu an oynuyor mu? Uygulama arka plandayken `false`. */
  isPlaying: boolean;
  onBreak?: (() => void) | undefined;
  onFinish?: (() => void) | undefined;
  clock?: Clock | undefined;
}

/** Oynanan süreyi sayar, zamanı gelince görev arasında mola önerir. */
export function useDayDone(options: DayDoneOptions) {
  const { minutes = breakMinutes.default, isPlaying, onBreak, onFinish, clock = systemClock } = options;
  const [state, send] = useMachine(dayDone(minutes), (next, previous) => {
    if (next.phase === previous.phase) return;
    if (next.phase === 'break') onBreak?.();
    if (next.phase === 'done') onFinish?.();
  });
  const counting = isPlaying && state.phase === 'playing';
  useEffect(() => {
    if (!counting) return;
    let from = clock.now();
    let timer: unknown;
    const add = () => {
      const now = clock.now();
      // Cihaz uyuduysa geçen süre oyun sayılmaz.
      const ms = Math.min(now - from, 10_000);
      from = now;
      send({ type: 'play', ms });
    };
    const tick = () => {
      add();
      timer = clock.setTimeout(tick, 5000);
    };
    timer = clock.setTimeout(tick, 5000);
    return () => {
      clock.clearTimeout(timer);
      add();
    };
  }, [counting, clock, send]);
  return {
    ...state,
    /** Görev ya da ekran bitince çağrılır: vakit geldiyse mola ekranı açılır. */
    taskEnded: () => send({ type: 'pause' }),
    keepGoing: () => send({ type: 'continue' }),
    finish: () => send({ type: 'finish' }),
  };
}
