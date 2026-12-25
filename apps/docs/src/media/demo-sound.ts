import type { AudioAdapterEvent, CreateAudio, CreateSpeech, SpeechAdapterEvent } from '@ds/core';

/** Hikâyelerin sessiz çalıcısı: zamanı ilerletir, ses çıkarmaz. Gerçek uygulama telaffuz listesinden gelen dosyayı çalar. */
export const silentAudio =
  (duration: number): CreateAudio =>
  (_source, emit: (event: AudioAdapterEvent) => void) => {
    const step = 100;
    let position = 0;
    let rate = 1;
    let timer: ReturnType<typeof setInterval> | undefined;
    const pause = () => clearInterval(timer);
    return {
      play() {
        pause();
        emit({ type: 'ready', duration });
        emit({ type: 'playing' });
        timer = setInterval(() => {
          position = Math.min(duration, position + (step / 1000) * rate);
          emit({ type: 'time', position });
          if (position < duration) return;
          pause();
          emit({ type: 'ended' });
        }, step);
      },
      pause,
      seek: (next) => (position = next),
      setRate: (next) => (rate = next),
      dispose: pause,
    };
  };

/** Hikâyelerin örnek mikrofonu: gerçek mikrofonu açmaz, konuşmaya benzeyen bir ses yüksekliği verir. `misses`: ilk kaç denemede duymaz. */
export const pretendSpeechAfter = (misses: number): CreateSpeech => (emit: (event: SpeechAdapterEvent) => void) => {
  let tries = 0;
  const step = 80;
  let tick = 0;
  let timer: ReturnType<typeof setInterval> | undefined;
  let result: ReturnType<typeof setTimeout> | undefined;
  const quiet = () => {
    clearInterval(timer);
    clearTimeout(result);
  };
  return {
    start() {
      quiet();
      emit({ type: 'listening' });
      timer = setInterval(() => {
        tick += 1;
        emit({ type: 'level', level: Math.abs(Math.sin(tick / 3) * Math.cos(tick / 7)) });
      }, step);
    },
    stop() {
      quiet();
      emit({ type: 'processing' });
      tries += 1;
      result = setTimeout(() => emit(tries > misses ? { type: 'heard', text: 'I like cats.' } : { type: 'not-heard' }), step * 8);
    },
    cancel: quiet,
    dispose: quiet,
  };
};

/** Her seferinde duyan örnek mikrofon. */
export const pretendSpeech = /* @__PURE__ */ pretendSpeechAfter(0);
