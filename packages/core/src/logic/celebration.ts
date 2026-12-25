import { useEffect } from 'react';
import type { CharacterMotion } from '../names/character.ts';
import { systemClock, type Clock } from './clock.ts';
import { useMachine, type MachineSpec } from './machine.ts';
import { timing } from './timing.ts';

/** Kutlamada karakterin hareketi. */
export type CelebrationMotion = Extract<CharacterMotion, 'stamp' | 'high-five' | 'jump'>;

/** Görevde damga ile amblem çak dönüşümlüdür, birinci görev damgayla başlar. Şehirde damga basılır, sonra zıplanır. */
export function celebrationMotion(kind: 'task' | 'city', taskNumber = 1): CelebrationMotion {
  if (kind === 'city') return 'jump';
  return taskNumber % 2 === 1 ? 'stamp' : 'high-five';
}

/** Ekrandaki kutlama. */
export interface CelebrationShow {
  kind: 'task' | 'city';
  motion: CelebrationMotion;
  /** Görevin sonucu, 1 ile 4 arası yıldız. */
  stars: number | null;
  cityId: string | null;
  /** Hareket bitti ya da dokunuşla atlandı; son hâl duruyor. */
  settled: boolean;
}

/** Kutlamaların durumu. */
export interface CelebrationState {
  show: CelebrationShow | null;
  /** Bugüne kadar kutlanan görev sayısı. */
  tasks: number;
  /** Kutlanmış şehirler. Aynı şehir ikinci kez kutlanmaz. */
  cities: readonly string[];
}

/** Kutlamada olabilecekler. */
export type CelebrationEvent =
  | { type: 'task'; stars: number }
  | { type: 'city'; cityId: string }
  | { type: 'settle' }
  | { type: 'close' };

/** Kutlama, yapılan işle orantılıdır: görev kısa, şehir büyük. Her doğru cevapta çalışmaz. */
export function celebration(from: { tasks?: number | undefined; cities?: readonly string[] | undefined } = {}): MachineSpec<CelebrationState, CelebrationEvent> {
  return {
    initial: { show: null, tasks: from.tasks ?? 0, cities: from.cities ?? [] },
    reduce(state, event) {
      switch (event.type) {
        case 'task': {
          const stars = Math.min(4, Math.max(1, Math.round(event.stars)));
          const tasks = state.tasks + 1;
          return { ...state, tasks, show: { kind: 'task', motion: celebrationMotion('task', tasks), stars, cityId: null, settled: false } };
        }
        case 'city':
          if (state.cities.includes(event.cityId)) return state;
          return {
            ...state,
            cities: [...state.cities, event.cityId],
            show: { kind: 'city', motion: celebrationMotion('city'), stars: null, cityId: event.cityId, settled: false },
          };
        case 'settle':
          return state.show === null || state.show.settled ? state : { ...state, show: { ...state.show, settled: true } };
        case 'close':
          return state.show === null ? state : { ...state, show: null };
      }
    },
  };
}

/** Kutlamanın süresi. */
export function celebrationDuration(kind: CelebrationShow['kind']): number {
  return kind === 'city' ? timing.cityCelebration : timing.taskCelebration;
}

/** `useCelebration` ayarları. */
export interface CelebrationOptions {
  /** Daha önce kutlanan görev sayısı ve şehirler; uygulamanın kaydından gelir. */
  tasks?: number | undefined;
  cities?: readonly string[] | undefined;
  /** Yeni kutlama açılınca. Kaydı uygulama tutar. */
  onShow?: ((show: CelebrationShow) => void) | undefined;
  clock?: Clock | undefined;
}

/** Kutlamaları yürütür. Bir dokunuş son hâle getirir. */
export function useCelebration(options: CelebrationOptions = {}) {
  const { onShow, clock = systemClock } = options;
  const [state, send] = useMachine(celebration(options), (next, previous, event) => {
    if ((event.type === 'task' || event.type === 'city') && next.show !== null && next.show !== previous.show) onShow?.(next.show);
  });
  const { show } = state;
  useEffect(() => {
    if (show === null || show.settled) return;
    const timer = clock.setTimeout(() => send({ type: 'settle' }), celebrationDuration(show.kind));
    return () => clock.clearTimeout(timer);
  }, [show, clock, send]);
  return {
    show,
    task: (stars: number) => send({ type: 'task', stars }),
    city: (cityId: string) => send({ type: 'city', cityId }),
    settle: () => send({ type: 'settle' }),
    close: () => send({ type: 'close' }),
  };
}
