import { systemClock, type Clock } from './clock.ts';
import { createCountdown, type PauseReason } from './countdown.ts';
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
  /** Son başladığı ya da durduğu anda kalan milisaniye. `null`: haber süresizdir. */
  left: number | null;
}

/** Haberi durduran neden. */
export type ToastPauseReason = PauseReason;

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

const carriesAction = (content: unknown) => Boolean(content && typeof content === 'object' && 'action' in content && content.action);

/** Yeni sıra açar. Aynı anda tek haber görünür, öbürleri bekler. */
export function createToastQueue<T>(options: { clock?: Clock | undefined } = {}): ToastQueue<T> {
  const { clock = systemClock } = options;
  const store = createStore<ToastQueueState<T>>({ current: null, waiting: [], paused: false, left: null });
  let count = 0;
  const countdown = createCountdown(() => advance(), { clock });
  // Kalan süre haberle birlikte okunur: çizgiyi haberi çizen yer çizer.
  countdown.subscribe(() => store.set({ ...store.get(), ...countdown.get() }));

  function advance() {
    const [next = null, ...waiting] = store.get().waiting;
    store.set({ ...store.get(), current: next, waiting });
    // Kapanan haberin üstündeki dokunuş ve odak yenisini durdurmaz.
    countdown.start(next?.duration ?? null, ['hidden']);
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
        countdown.start(entry.duration);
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
      countdown.stop();
      store.set({ current: null, waiting: [], paused: false, left: null });
    },
    pause: countdown.pause,
    resume: countdown.resume,
  };
}

/** Sıranın durumunu okur. */
export function useToastQueue<T>(queue: ToastQueue<T>): ToastQueueState<T> {
  return useStore(queue);
}
