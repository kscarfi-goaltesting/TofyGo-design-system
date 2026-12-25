import { systemClock, type Clock, type TimerHandle } from './clock.ts';
import { useStore } from './machine.ts';
import { createStore, type Store } from './store.ts';
import { timing } from './timing.ts';

/** Sıradaki bir haber. */
export interface ToastEntry<T> {
  id: string;
  content: T;
  /** Ekranda kalacağı süre. `null` ise kendiliğinden kapanmaz. */
  duration: number | null;
  /** Süreyi uygulama verdi. Vermediyse içinde iş olan haber web'de kapatılana kadar durur. */
  isTimed: boolean;
}

/** Haberlerin durumu. */
export interface ToastQueueState<T> {
  /** Ekrandaki tek haber. */
  current: ToastEntry<T> | null;
  waiting: readonly ToastEntry<T>[];
  /** Dokunuluyor ya da odakta; süre durdu. */
  paused: boolean;
}

/** Haberi durduran neden. */
export type ToastPauseReason = 'hover' | 'focus' | 'touch' | 'hidden';

/** Haber gösterirken verilebilecekler. */
export interface ToastShowOptions {
  /** Aynı kimlikle gelen haber eskisinin yerine geçer. */
  id?: string | undefined;
  duration?: number | null | undefined;
  /** İçinde iş olan haber daha uzun kalır. Verilmezse haberin kendi `action` alanına bakılır. */
  hasAction?: boolean | undefined;
}

/** Haber sırası. React dışından da çağrılır. */
export interface ToastQueue<T> extends Pick<Store<ToastQueueState<T>>, 'get' | 'subscribe'> {
  show(content: T, options?: ToastShowOptions): string;
  /** Kimlik verilmezse ekrandaki haberi kapatır. */
  dismiss(id?: string): void;
  clear(): void;
  pause(reason: ToastPauseReason): void;
  resume(reason: ToastPauseReason): void;
}

/** Devam ederken kalan en kısa süre. Parmağını çeken çocuk haberi yine okuyabilir. */
const MIN_LEFT = 2000;

const carriesAction = (content: unknown) => Boolean(content && typeof content === 'object' && 'action' in content && content.action);

/** Yeni sıra açar. Aynı anda tek haber görünür, öbürleri bekler. */
export function createToastQueue<T>(options: { clock?: Clock | undefined } = {}): ToastQueue<T> {
  const { clock = systemClock } = options;
  const store = createStore<ToastQueueState<T>>({ current: null, waiting: [], paused: false });
  const reasons = new Set<ToastPauseReason>();
  let timer: TimerHandle = null;
  let endsAt = 0;
  let left = 0;
  let count = 0;

  const stop = () => {
    if (timer !== null) clock.clearTimeout(timer);
    timer = null;
  };
  const run = (ms: number) => {
    stop();
    endsAt = clock.now() + ms;
    timer = clock.setTimeout(() => advance(), ms);
  };
  const start = (entry: ToastEntry<T> | null) => {
    stop();
    if (entry === null || entry.duration === null) return;
    left = entry.duration;
    if (reasons.size === 0) run(entry.duration);
  };
  function advance() {
    const [next = null, ...waiting] = store.get().waiting;
    // Kapanan haberin üstündeki dokunuş ve odak yenisini durdurmaz.
    reasons.delete('hover');
    reasons.delete('focus');
    reasons.delete('touch');
    store.set({ current: next, waiting, paused: reasons.size > 0 });
    start(next);
  }

  return {
    get: store.get,
    subscribe: store.subscribe,
    show(content, { id, duration, hasAction = carriesAction(content) } = {}) {
      count += 1;
      const entry: ToastEntry<T> = {
        id: id ?? `toast-${count}`,
        content,
        duration: duration === undefined ? (hasAction ? timing.toastWithAction : timing.toast) : duration,
        isTimed: duration !== undefined,
      };
      const state = store.get();
      if (state.current === null || state.current.id === entry.id) {
        store.set({ ...state, current: entry });
        start(entry);
      } else if (state.waiting.some((item) => item.id === entry.id)) {
        store.set({ ...state, waiting: state.waiting.map((item) => (item.id === entry.id ? entry : item)) });
      } else {
        store.set({ ...state, waiting: [...state.waiting, entry] });
      }
      return entry.id;
    },
    dismiss(id) {
      const state = store.get();
      if (state.current !== null && (id === undefined || state.current.id === id)) advance();
      else if (state.waiting.some((item) => item.id === id)) {
        store.set({ ...state, waiting: state.waiting.filter((item) => item.id !== id) });
      }
    },
    clear() {
      stop();
      reasons.clear();
      store.set({ current: null, waiting: [], paused: false });
    },
    pause(reason) {
      const running = reasons.size === 0;
      reasons.add(reason);
      if (running && timer !== null) {
        left = endsAt - clock.now();
        stop();
      }
      store.set({ ...store.get(), paused: true });
    },
    resume(reason) {
      if (!reasons.delete(reason) || reasons.size > 0) return;
      const state = store.get();
      store.set({ ...state, paused: false });
      if (state.current !== null && state.current.duration !== null) run(Math.max(MIN_LEFT, left));
    },
  };
}

/** Sıranın durumunu okur. */
export function useToastQueue<T>(queue: ToastQueue<T>): ToastQueueState<T> {
  return useStore(queue);
}
