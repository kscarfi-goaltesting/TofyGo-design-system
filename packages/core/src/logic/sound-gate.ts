import { useStore } from './machine.ts';
import { createStore, type Store } from './store.ts';

/** Ayrı ayrı açılıp kapanan üç kanal. Öğretilen kelimenin sesi hiçbirine bağlı değildir. */
export const soundChannels = ['effects', 'haptics', 'music'] as const;
export type SoundChannel = (typeof soundChannels)[number];

/** Kapıyı tutan ses: öğretilen kelime ya da çocuğun konuşması. İkisi de her efektten önce gelir. */
export type SoundTurn = 'word' | 'recording';

/**
 * Ses kapısı: kelime çalarken ve kayıt sürerken efekt de titreşim de olmaz, aynı anda tek kelime çalar.
 * Değeri kapıyı tutandır, kimse tutmuyorsa `null`. Müzik kelimede kısılır, kayıtta susar.
 */
export interface SoundGate extends Pick<Store<SoundTurn | null>, 'get' | 'subscribe'> {
  /**
   * Kelime başlarken çağrılır; çalan başka kelimeyi ve süren kaydı durdurur. Dönen işlev kelime bitince çağrılır.
   * `shared`: sesi bir bileşen değil ekranın kendisi çalıyor.
   */
  speak(stop?: () => void, shared?: boolean): () => void;
  /** Mikrofon açılırken çağrılır; çalan kelimeyi durdurur. Dönen işlev kayıt kapanınca çağrılır. */
  record(stop?: () => void): () => void;
  /** Çalan kelimeyi durdurur, kapıyı tutmaz. "Sıra sende" anı duyulsun diye kayıttan önce çağrılır. */
  hush(): void;
  /** Uygulama ses çalarken kapıyı kapalı tutar. Bir bileşenin kelimesi susar; ekranın çaldığı ses o sesin kendisidir, durmaz. */
  hold(): () => void;
}

interface Turn {
  kind: SoundTurn;
  stop: (() => void) | undefined;
  shared: boolean;
}

/** Yeni kapı açar. Uygulama hazır olan `soundGate` kapısını kullanır. */
export function createSoundGate(): SoundGate {
  const open = createStore<SoundTurn | null>(null);
  let turn: Turn | null = null;
  let holds = 0;
  const settle = () => open.set(turn?.kind ?? (holds > 0 ? 'word' : null));
  const take = (mine: Turn) => {
    const previous = turn;
    turn = mine;
    settle();
    previous?.stop?.();
    return () => {
      if (turn !== mine) return;
      turn = null;
      settle();
    };
  };
  return {
    get: open.get,
    subscribe: open.subscribe,
    speak: (stop, shared = false) => take({ kind: 'word', stop, shared }),
    record: (stop) => take({ kind: 'recording', stop, shared: false }),
    hush() {
      const previous = turn;
      turn = null;
      settle();
      previous?.stop?.();
    },
    hold() {
      holds++;
      settle();
      if (!turn?.shared) turn?.stop?.();
      return () => {
        holds--;
        settle();
      };
    },
  };
}

/** Bütün sayfanın ortak kapısı. */
export const soundGate: SoundGate = /* @__PURE__ */ createSoundGate();

/** Şu an kelime çalıyor mu ya da çocuk konuşuyor mu? */
export function useSpeaking(gate: SoundGate = soundGate): boolean {
  return useStore(gate) !== null;
}
