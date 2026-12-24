import { useCallback, useInsertionEffect, useRef, useState, useSyncExternalStore } from 'react';

/** Bir durum makinesi: ilk durum ve olaydan yeni durum üreten saf işlev. Değişiklik yoksa aynı nesne döner. */
export interface MachineSpec<S, E> {
  initial: S;
  reduce(state: S, event: E): S;
}

/** Değeri tutan, değişince haber veren küçük depo. React dışından da kullanılır; işlevleri tek başına da verilebilir. */
export interface Store<S> {
  get: () => S;
  set: (next: S) => void;
  subscribe: (listener: () => void) => () => void;
}

/** Yeni depo açar. */
export function createStore<S>(initial: S): Store<S> {
  let value = initial;
  const listeners = new Set<() => void>();
  return {
    get: () => value,
    set(next) {
      if (Object.is(next, value)) return;
      value = next;
      for (const listener of [...listeners]) listener();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

/** Deponun değerini okur, değişince bileşeni yeniler. */
export function useStore<S>(store: Pick<Store<S>, 'get' | 'subscribe'>): S {
  return useSyncExternalStore(store.subscribe, store.get, store.get);
}

/**
 * En yeni değeri tutar. Etki yeniden kurulmadan okunur.
 * Alt bileşenin etkisi üsttekinden önce çalışır; değer bu yüzden bütün etkilerden önce yazılır.
 */
export function useLatest<T>(value: T): { readonly current: T } {
  const latest = useRef(value);
  useInsertionEffect(() => {
    latest.current = value;
  });
  return latest;
}

/** Olayları sırayla uygular ve son durumu döner. Testte ve belgede kullanılır. */
export function runMachine<S, E>(spec: MachineSpec<S, E>, events: readonly E[], from: S = spec.initial): S {
  return events.reduce((state, event) => spec.reduce(state, event), from);
}

/**
 * Makineyi bileşene bağlar. Olay her zaman en yeni durumla işlenir; `onChange` her geçişte bir kez çağrılır.
 * Yeni soru ya da yeni oyun için bileşene yeni `key` verilir. İşlev verilirse makine bir kez kurulur.
 */
export function useMachine<S, E>(
  spec: MachineSpec<S, E> | (() => MachineSpec<S, E>),
  onChange?: (next: S, previous: S, event: E) => void,
  /** Değişince makine başlangıç durumundan yeniden kurulur. */
  resetKey?: string | number,
): readonly [S, (event: E) => void] {
  const build = () => {
    const first = typeof spec === 'function' ? spec() : spec;
    return { first, store: createStore(first.initial), resetKey };
  };
  const [held, setHeld] = useState(build);
  let now = held;
  if (!Object.is(held.resetKey, resetKey)) setHeld((now = build()));
  const { store } = now;
  const current = typeof spec === 'function' ? now.first : spec;
  const latest = useLatest({ spec: current, onChange });
  const send = useCallback(
    (event: E) => {
      const previous = store.get();
      const next = latest.current.spec.reduce(previous, event);
      if (Object.is(next, previous)) return;
      store.set(next);
      latest.current.onChange?.(next, previous, event);
    },
    [store, latest],
  );
  return [useStore(store), send];
}
