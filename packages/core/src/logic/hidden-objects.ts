import { useEffect, useState } from 'react';
import { systemClock, type Clock } from './clock.ts';
import { useMachine, type MachineSpec } from './machine.ts';
import { timing } from './timing.ts';

/** Oyunun durumu. */
export interface HiddenObjectsState {
  /** Bulunan nesneler, bulunma sırasıyla. */
  found: readonly string[];
  /** Şu an aranan nesne. Hepsi bulununca `null`. */
  target: string | null;
  /** Yeri gösterilen nesne. */
  hinted: string | null;
  /** Aranan nesne değişeli boş yere yapılan dokunuş. Çocuğa gösterilmez. */
  tries: number;
  done: boolean;
}

/** Oyunda olabilecekler. Boş yere dokununca `id` verilmez. */
export type HiddenObjectsEvent = { type: 'tap'; id?: string | undefined } | { type: 'aim'; id: string } | { type: 'hint' };

/** Oyunun kuralları. */
export interface HiddenObjectsConfig {
  /** Bu kadar boş dokunuştan sonra ipucu kendiliğinden gelir. */
  hintAfter?: number | undefined;
}

/** Gizli nesne arama. Sıra beklenmez: çocuk hangisini bulursa o sayılır. */
export function hiddenObjects(ids: readonly string[], config: HiddenObjectsConfig = {}): MachineSpec<HiddenObjectsState, HiddenObjectsEvent> {
  const { hintAfter = 4 } = config;
  return {
    initial: { found: [], target: ids[0] ?? null, hinted: null, tries: 0, done: ids.length === 0 },
    reduce(state, event) {
      if (state.done) return state;
      if (event.type === 'hint') return state.hinted === state.target ? state : { ...state, hinted: state.target };
      if (event.type === 'aim') {
        if (!ids.includes(event.id) || state.found.includes(event.id) || state.target === event.id) return state;
        return { ...state, target: event.id, hinted: null, tries: 0 };
      }
      if (event.id === undefined || !ids.includes(event.id)) {
        const tries = state.tries + 1;
        return { ...state, tries, hinted: tries >= hintAfter ? state.target : state.hinted };
      }
      if (state.found.includes(event.id)) return state;
      const found = [...state.found, event.id];
      const rest = ids.filter((id) => !found.includes(id));
      const kept = state.target !== null && rest.includes(state.target);
      return {
        found,
        target: kept ? state.target : (rest[0] ?? null),
        hinted: kept ? state.hinted : null,
        tries: kept ? state.tries : 0,
        done: rest.length === 0,
      };
    },
  };
}

/** `useHiddenObjects` ayarları. */
export interface HiddenObjectsOptions extends HiddenObjectsConfig {
  ids: readonly string[];
  onFound?: ((id: string) => void) | undefined;
  onDone?: (() => void) | undefined;
  /** Bulunan nesnenin cümlesi bu kadar durur, sonra sıradaki sorulur. */
  hold?: number | undefined;
  clock?: Clock | undefined;
}

/** Gizli nesne oyununu yürütür. */
export function useHiddenObjects(options: HiddenObjectsOptions) {
  const { ids, onFound, onDone, hold = timing.foundHold, clock = systemClock } = options;
  const [cheer, setCheer] = useState<string | null>(null);
  const [state, send] = useMachine(hiddenObjects(ids, options), (next, previous) => {
    const found = next.found[previous.found.length];
    if (found !== undefined) {
      setCheer(found);
      onFound?.(found);
    }
    if (next.done && !previous.done) onDone?.();
  });
  useEffect(() => {
    if (cheer === null) return;
    const timer = clock.setTimeout(() => setCheer(null), hold);
    return () => clock.clearTimeout(timer);
  }, [cheer, hold, clock]);
  return {
    ...state,
    /** Az önce bulunan nesne: "buldun" cümlesi okunana kadar durur. */
    cheer,
    remaining: ids.length - state.found.length,
    status: (id: string): 'hidden' | 'hint' | 'found' => (state.found.includes(id) ? 'found' : state.hinted === id ? 'hint' : 'hidden'),
    tap: (id?: string) => send({ type: 'tap', id }),
    aim: (id: string) => send({ type: 'aim', id }),
    hint: () => send({ type: 'hint' }),
  };
}
