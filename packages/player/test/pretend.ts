import type { CreateAudio, CreateSpeech } from '@ds/core';

const nothing = () => {};

/** 600 ms süren kelime. */
export const pretendWord: CreateAudio = (_source, emit) => {
  let timer: ReturnType<typeof setTimeout>;
  return {
    play() {
      emit({ type: 'playing' });
      timer = setTimeout(() => emit({ type: 'ended' }), 600);
    },
    pause: () => clearTimeout(timer),
    seek: nothing,
    setRate: nothing,
    dispose: () => clearTimeout(timer),
  };
};

/** Mikrofonu ne zaman açılıp kapandığını not eden dinleyici. Kapanması 40 ms sürer, söz ondan `thinks` ms sonra tanınır. */
export const pretendSpeech =
  (note: (what: 'start' | 'stop' | 'cancel') => void, thinks: number): CreateSpeech =>
  (emit) => ({
    start() {
      note('start');
      emit({ type: 'listening' });
    },
    stop() {
      note('stop');
      setTimeout(() => emit({ type: 'processing' }), 40);
      setTimeout(() => emit({ type: 'heard', text: 'cat' }), 40 + thinks);
    },
    cancel: () => note('cancel'),
    dispose: nothing,
  });
