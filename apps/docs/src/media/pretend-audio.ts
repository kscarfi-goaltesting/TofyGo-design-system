import type { CreateAudio } from '@tofygo/ui';

/** Hikâyelerin çalıcısı: ses dosyası istemez, bir kelime kadar "çalar" ve biter. Uygulama kendi çalıcısını verir. */
export const pretendAudio: CreateAudio = (_source, emit) => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return {
    play: () => {
      emit({ type: 'playing' });
      timer = setTimeout(() => emit({ type: 'ended' }), 1200);
    },
    pause: () => clearTimeout(timer),
    seek: () => {},
    setRate: () => {},
    dispose: () => clearTimeout(timer),
  };
};
