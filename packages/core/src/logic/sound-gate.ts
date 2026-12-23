import { createStore, useStore, type Store } from './machine.ts';

/** Ses kapısı: İngilizce kelime çalarken bütün efektler susar, aynı anda tek kelime çalar. */
export interface SoundGate extends Pick<Store<boolean>, 'get' | 'subscribe'> {
  /** Kelime başlarken çağrılır; çalan başka kelimeyi durdurur. Dönen işlev kelime bitince çağrılır. */
  speak(stop?: () => void): () => void;
}

/** Yeni kapı açar. Uygulama hazır olan `soundGate` kapısını kullanır. */
export function createSoundGate(): SoundGate {
  const speaking = createStore(false);
  let turn: { stop: (() => void) | undefined } | null = null;
  return {
    get: speaking.get,
    subscribe: speaking.subscribe,
    speak(stop) {
      const previous = turn;
      const mine = { stop };
      turn = mine;
      speaking.set(true);
      previous?.stop?.();
      return () => {
        if (turn !== mine) return;
        turn = null;
        speaking.set(false);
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
