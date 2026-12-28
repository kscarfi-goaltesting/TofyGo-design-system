import { createContext, use, useEffect, useId, useState } from 'react';
import type { CharacterMotion } from '../names/character.ts';
import { systemClock, type Clock } from './clock.ts';
import { warnOnce } from './dev.ts';
import { useMachine, useStore, type MachineSpec } from './machine.ts';
import { createStore, type Store } from './store.ts';
import { timing } from './timing.ts';

/** Sayfadaki sahnelerin defteri. Son açılan sahne oynar, öbürleri durur. */
export interface CharacterStageRegistry extends Pick<Store<string | null>, 'get' | 'subscribe'> {
  /** Sahneyi açar, kapatan işlevi döner. */
  open(id: string): () => void;
}

/** Yeni defter açar. Uygulama hazır olan `characterStages` defterini kullanır. */
export function createCharacterStageRegistry(): CharacterStageRegistry {
  const active = createStore<string | null>(null);
  let stages: readonly string[] = [];
  const publish = () => active.set(stages[stages.length - 1] ?? null);
  return {
    get: active.get,
    subscribe: active.subscribe,
    open(id) {
      if (stages.length > 0 && !stages.includes(id)) {
        warnOnce('character-stage', 'Ekranda aynı anda tek karakter olur. İkinci CharacterStage açıldı, ilki durdu.');
      }
      stages = [...stages.filter((stage) => stage !== id), id];
      publish();
      return () => {
        stages = stages.filter((stage) => stage !== id);
        publish();
      };
    },
  };
}

/** Bütün sayfanın ortak defteri. */
export const characterStages: CharacterStageRegistry = /* @__PURE__ */ createCharacterStageRegistry();

/** Bu parçanın içindeki karakterler sahneye çıkmaz: ekranları gidiyordur ya da önlerinden başka bir karakter geçiyordur. */
export const CharacterHoldContext = /* @__PURE__ */ createContext(false);

/** Sahnenin durumu. */
export interface CharacterStageState {
  /** `still`: duran kare. `breathing`: nefes, iki hareketin arası. `playing`: hareket oynuyor. */
  phase: 'still' | 'breathing' | 'playing';
  /** Oynayan hareket. */
  motion: CharacterMotion | null;
  /** Nefesten sonra oynayacak hareket. */
  next: CharacterMotion | null;
  /** Son hareketin bittiği an. Daha hiç oynamadıysa beklemek gerekmez. */
  endedAt: number | null;
}

/** Sahnede olabilecekler. `at`: olayın anı, milisaniye. */
export type CharacterStageEvent =
  | { type: 'request'; motion: CharacterMotion; at: number }
  | { type: 'end'; at: number }
  | { type: 'breathed'; at: number }
  | { type: 'rest' };

/** Tek sahne, tek hareket. Yeni istek oynayanı keser; arada en az 400 ms nefes kalır. */
export function characterStage(breath: number = timing.characterBreath): MachineSpec<CharacterStageState, CharacterStageEvent> {
  const ready = (state: CharacterStageState, at: number) => state.endedAt === null || at - state.endedAt >= breath;
  return {
    initial: { phase: 'still', motion: null, next: null, endedAt: null },
    reduce(state, event) {
      switch (event.type) {
        case 'request': {
          if (event.motion === 'breathe') {
            const endedAt = state.phase === 'playing' ? event.at : state.endedAt;
            return { phase: 'breathing', motion: null, next: null, endedAt };
          }
          if (state.phase === 'playing') return { phase: 'breathing', motion: null, next: event.motion, endedAt: event.at };
          if (ready(state, event.at)) return { ...state, phase: 'playing', motion: event.motion, next: null };
          return { ...state, phase: 'breathing', next: event.motion };
        }
        case 'end':
          return state.phase === 'playing' ? { phase: 'breathing', motion: null, next: null, endedAt: event.at } : state;
        case 'breathed':
          if (state.next === null || !ready(state, event.at)) return state;
          return { ...state, phase: 'playing', motion: state.next, next: null };
        case 'rest':
          return state.phase === 'still' ? state : { ...state, phase: 'still', motion: null, next: null };
      }
    },
  };
}

/** `useCharacterStage` ayarları. */
export interface CharacterStageOptions {
  /** İstenen hareket. `breathe` yalnızca nefes alır. */
  motion: CharacterMotion;
  /** Aynı hareketi yeniden oynatmak için değiştirilir. */
  playKey?: string | number | undefined;
  /** Durdurulduysa duran kare görünür. */
  paused?: boolean | undefined;
  /** Hareketten önce arayüzün bitmesi beklenir, milisaniye. */
  delay?: number | undefined;
  /** Hareket bitince ya da dokunuşla kesilince. */
  onEnd?: ((motion: CharacterMotion) => void) | undefined;
  registry?: CharacterStageRegistry | undefined;
  clock?: Clock | undefined;
}

/** Sahnenin görünen hâli. */
export interface CharacterStageView {
  /** Sayfada oynama sırası bu sahnede mi? */
  isActive: boolean;
  phase: CharacterStageState['phase'];
  /** Şu an çizilecek hareket. */
  motion: CharacterMotion;
  /** Oynatıcı hareketi bitirince çağırır. */
  end(): void;
}

/** Karakterin sahnesi. Sayfada tek karakter ve tek hareket olmasını kendisi sağlar. */
export function useCharacterStage(options: CharacterStageOptions): CharacterStageView {
  const { motion, playKey, paused = false, delay = 0, onEnd, registry = characterStages, clock = systemClock } = options;
  const id = useId();
  const isActive = useStore(registry) === id;
  const [state, send] = useMachine(characterStage(), (_next, previous, event) => {
    if (event.type === 'end' && previous.motion !== null) onEnd?.(previous.motion);
  });

  const isHeld = use(CharacterHoldContext);
  useEffect(() => (isHeld ? undefined : registry.open(id)), [registry, id, isHeld]);

  const playable = isActive && !paused;
  useEffect(() => {
    if (!playable) {
      send({ type: 'rest' });
      return;
    }
    const request = () => send({ type: 'request', motion, at: clock.now() });
    if (delay <= 0) {
      request();
      return;
    }
    const timer = clock.setTimeout(request, delay);
    return () => clock.clearTimeout(timer);
  }, [playable, motion, playKey, delay, clock, send]);

  const { next, endedAt } = state;
  useEffect(() => {
    if (next === null || endedAt === null) return;
    const due = endedAt + timing.characterBreath;
    // Zamanlayıcı saatten bir milisaniye erken çalabilir. Nefes yine bitmiştir: yoksa karakter takılır, onu bekleyen uygulama da.
    const timer = clock.setTimeout(() => send({ type: 'breathed', at: Math.max(due, clock.now()) }), Math.max(0, due - clock.now()));
    return () => clock.clearTimeout(timer);
  }, [next, endedAt, clock, send]);

  return {
    isActive,
    phase: state.phase,
    motion: state.phase === 'breathing' ? 'breathe' : (state.motion ?? motion),
    end: () => send({ type: 'end', at: clock.now() }),
  };
}

/** Bileşen ekranda mı ve sistem hareketi azaltmak istiyor mu? İkisi de karakteri durdurur. */
export function shouldCharacterPlay(conditions: { isVisible: boolean; reducedMotion: boolean; paused?: boolean | undefined }): boolean {
  return conditions.isVisible && !conditions.reducedMotion && conditions.paused !== true;
}

/** Nefes sayacı: metin okunan ekranda karakter bir turdan sonra durur. `resetKey` değişince baştan sayar. */
export function useBreathLimit(loops: number | undefined, resetKey?: string | number): { stopped: boolean; loop(): void } {
  const [held, setHeld] = useState({ key: resetKey, count: 0 });
  const count = held.key === resetKey ? held.count : 0;
  return {
    stopped: loops !== undefined && count >= loops,
    loop: () => setHeld((last) => ({ key: resetKey, count: (last.key === resetKey ? last.count : 0) + 1 })),
  };
}
