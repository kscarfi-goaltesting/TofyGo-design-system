import { createStore, useStore, type Store } from './machine.ts';

/** Ses kapısı: İngilizce kelime çalarken bütün efektler susar, aynı anda tek kelime çalar. */
export interface SoundGate extends Pick<Store<boolean>, 'get' | 'subscribe'> {
  /**
   * Kelime başlarken çağrılır; çalan başka kelimeyi durdurur. Dönen işlev kelime bitince çağrılır.
   * `shared`: sesi bir bileşen değil ekranın kendisi çalıyor.
   */
  speak(stop?: () => void, shared?: boolean): () => void;
  /** Uygulama ses çalarken kapıyı kapalı tutar. Bir bileşenin kelimesi susar; ekranın çaldığı ses o sesin kendisidir, durmaz. */
  hold(): () => void;
}

/** Yeni kapı açar. Uygulama hazır olan `soundGate` kapısını kullanır. */
export function createSoundGate(): SoundGate {
  const speaking = createStore(false);
  let turn: { stop: (() => void) | undefined; shared: boolean } | null = null;
  let holds = 0;
  const settle = () => speaking.set(turn !== null || holds > 0);
  return {
    get: speaking.get,
    subscribe: speaking.subscribe,
    speak(stop, shared = false) {
      const previous = turn;
      const mine = { stop, shared };
      turn = mine;
      settle();
      previous?.stop?.();
      return () => {
        if (turn !== mine) return;
        turn = null;
        settle();
      };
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

/** Efekt sesi şimdi çalabilir mi? Ses açıksa ve kelime çalmıyorsa evet. */
export function canPlayEffect(isSoundOn: boolean, gate: Pick<SoundGate, 'get'> = soundGate): boolean {
  return isSoundOn && !gate.get();
}

/** Şu an kelime çalıyor mu ya da çocuk konuşuyor mu? */
export function useSpeaking(gate: SoundGate = soundGate): boolean {
  return useStore(gate);
}
