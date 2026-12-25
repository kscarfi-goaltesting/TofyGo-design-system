import { useEffect } from 'react';
import { systemClock, type Clock } from './clock.ts';
import { useMachine, type MachineSpec } from './machine.ts';
import { timing } from './timing.ts';

/** Duraktaki şehrin hâli. */
export type JourneyStopStatus = 'done' | 'current' | 'next' | 'ahead';

/** Yolculuğun durumu. */
export interface JourneyState {
  /** Karakterin ve çocuğun bulunduğu durak. */
  at: number;
  /** Yürünen durak. Durulunca `null`. */
  to: number | null;
  /** Yolda atılan adım. */
  step: number;
  /** Varılan en uzak durak. Geri dönülünce de gezilmiş kalır. */
  reached: number;
}

/** Yolculukta olabilecekler. */
export type JourneyEvent = { type: 'travel'; to: number } | { type: 'step' } | { type: 'arrive' };

/** Haritada durak durak ilerleme. `steps`: iki durak arasındaki iz sayısı. `reached`: daha önce varılan en uzak durak. */
export function journey(stopCount: number, start: number, steps = 6, reached = start): MachineSpec<JourneyState, JourneyEvent> {
  const inside = (index: number) => Math.min(Math.max(0, stopCount - 1), Math.max(0, Math.floor(index)));
  const settle = (state: JourneyState, at: number): JourneyState => ({ at, to: null, step: 0, reached: Math.max(state.reached, at) });
  return {
    initial: { at: inside(start), to: null, step: 0, reached: Math.max(inside(start), inside(reached)) },
    reduce(state, event) {
      switch (event.type) {
        case 'travel': {
          const to = inside(event.to);
          // Yürürken gelen yeni istek önce varılan durağa oturur.
          const at = state.to ?? state.at;
          if (to === at) return state.to === null ? state : settle(state, at);
          return { ...settle(state, at), to };
        }
        case 'step':
          if (state.to === null) return state;
          return state.step + 1 >= steps ? settle(state, state.to) : { ...state, step: state.step + 1 };
        case 'arrive':
          return state.to === null ? state : settle(state, state.to);
      }
    },
  };
}

/** Durağın hâli: neredeydim, neredeyim, sırada ne var. Gezilen durak, geri dönülünce de gezilmiş kalır. */
export function journeyStop(at: number, index: number, reached: number = at): JourneyStopStatus {
  if (index === at) return 'current';
  const furthest = Math.max(at, reached);
  if (index <= furthest) return 'done';
  return index === furthest + 1 ? 'next' : 'ahead';
}

/** `useJourney` ayarları. */
export interface JourneyOptions {
  stopCount: number;
  /** Çocuğun bulunduğu durak. Değişince karakter oraya yürür. */
  current: number;
  /** Daha önce varılan en uzak durak; uygulamanın kaydından gelir. Verilmezse `current`. */
  reached?: number | undefined;
  steps?: number | undefined;
  onArrive?: ((index: number) => void) | undefined;
  clock?: Clock | undefined;
}

/** Yolculuğu yürütür. Adım başına 170 ms; dokunuş yürüyüşü bitirir. */
export function useJourney(options: JourneyOptions) {
  const { stopCount, current, reached, steps = 6, onArrive, clock = systemClock } = options;
  const [state, send] = useMachine(journey(stopCount, current, steps, reached), (next, previous) => {
    if (previous.to !== null && next.to === null) onArrive?.(next.at);
  });
  useEffect(() => {
    send({ type: 'travel', to: current });
  }, [current, send]);
  const { to, step } = state;
  useEffect(() => {
    if (to === null) return;
    const timer = clock.setTimeout(() => send({ type: 'step' }), timing.journeyStep);
    return () => clock.clearTimeout(timer);
  }, [to, step, clock, send]);
  return {
    ...state,
    isWalking: to !== null,
    /** Yolun ne kadarı yüründü, 0 ile 1 arası. */
    ratio: to === null ? 0 : step / steps,
    status: (index: number) => journeyStop(state.at, index, state.reached),
    arrive: () => send({ type: 'arrive' }),
  };
}
