import { useEffect } from 'react';
import { systemClock, type Clock } from './clock.ts';
import { useMachine, type MachineSpec } from './machine.ts';
import { timing } from './timing.ts';

/** Duraktaki şehrin hâli. */
export type JourneyStopStatus = 'done' | 'current' | 'next' | 'ahead';

/** Yolculuğun durumu. */
export interface JourneyState {
  /** Tofy'nin ve çocuğun bulunduğu durak. */
  at: number;
  /** Yürünen durak. Durulunca `null`. */
  to: number | null;
  /** Yolda atılan adım. */
  step: number;
}

/** Yolculukta olabilecekler. */
export type JourneyEvent = { type: 'travel'; to: number } | { type: 'step' } | { type: 'arrive' };

/** Haritada durak durak ilerleme. `steps`: iki durak arasındaki iz sayısı. */
export function journey(stopCount: number, start: number, steps = 6): MachineSpec<JourneyState, JourneyEvent> {
  const inside = (index: number) => Math.min(Math.max(0, stopCount - 1), Math.max(0, Math.floor(index)));
  return {
    initial: { at: inside(start), to: null, step: 0 },
    reduce(state, event) {
      switch (event.type) {
        case 'travel': {
          const to = inside(event.to);
          // Yürürken gelen yeni istek önce varılan durağa oturur.
          const at = state.to ?? state.at;
          return to === at ? (state.to === null ? state : { at, to: null, step: 0 }) : { at, to, step: 0 };
        }
        case 'step':
          if (state.to === null) return state;
          return state.step + 1 >= steps ? { at: state.to, to: null, step: 0 } : { ...state, step: state.step + 1 };
        case 'arrive':
          return state.to === null ? state : { at: state.to, to: null, step: 0 };
      }
    },
  };
}

/** Durağın hâli: neredeydim, neredeyim, sırada ne var. */
export function journeyStop(at: number, index: number): JourneyStopStatus {
  if (index < at) return 'done';
  if (index === at) return 'current';
  return index === at + 1 ? 'next' : 'ahead';
}

/** `useJourney` ayarları. */
export interface JourneyOptions {
  stopCount: number;
  /** Çocuğun bulunduğu durak. Değişince Tofy oraya yürür. */
  current: number;
  steps?: number | undefined;
  onArrive?: ((index: number) => void) | undefined;
  clock?: Clock | undefined;
}

/** Yolculuğu yürütür. Adım başına 170 ms; dokunuş yürüyüşü bitirir. */
export function useJourney(options: JourneyOptions) {
  const { stopCount, current, steps = 6, onArrive, clock = systemClock } = options;
  const [state, send] = useMachine(journey(stopCount, current, steps), (next, previous) => {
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
    status: (index: number) => journeyStop(state.at, index),
    arrive: () => send({ type: 'arrive' }),
  };
}
