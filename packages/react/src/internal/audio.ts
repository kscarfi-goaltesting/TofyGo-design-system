import type { AudioAdapter, AudioAdapterEvent, CreateAudio } from '@tofygo/core';

/** Tarayıcının ses ya da video öğesini çekirdeğin çalıcı arayüzüne bağlar. */
export function mediaAdapter(media: HTMLMediaElement, emit: (event: AudioAdapterEvent) => void): AudioAdapter {
  const life = new AbortController();
  const on = (name: keyof HTMLMediaElementEventMap, event: () => AudioAdapterEvent) => media.addEventListener(name, () => emit(event()), { signal: life.signal });
  on('durationchange', () => ({ type: 'ready', duration: media.duration }));
  on('playing', () => ({ type: 'playing' }));
  on('waiting', () => ({ type: 'waiting' }));
  on('timeupdate', () => ({ type: 'time', position: media.currentTime }));
  on('ended', () => ({ type: 'ended' }));
  on('error', () => ({ type: 'error' }));
  // Süresi zaten bilinen öğe `durationchange` haberini bir daha vermez.
  if (media.readyState > 0) emit({ type: 'ready', duration: media.duration });
  // Öğe bir kez hata verdiyse yeniden denemek için baştan yüklenir.
  if (media.error) media.load();
  return {
    play() {
      media.play().catch((reason: unknown) => {
        // `AbortError`: başlamadan durduruldu. Bu bir sorun değildir.
        if (!(reason instanceof DOMException && reason.name === 'AbortError')) emit({ type: 'error' });
      });
    },
    pause: () => media.pause(),
    seek(position) {
      media.currentTime = position;
    },
    setRate(rate) {
      // Öğe yeni sesi yüklerken hızı varsayılana döndürür; ikisi birlikte yazılır. Tarayıcı sesin perdesini korur.
      media.defaultPlaybackRate = rate;
      media.playbackRate = rate;
    },
    dispose() {
      life.abort();
      media.pause();
    },
  };
}

/** Uygulama çalıcı vermediyse tarayıcınınki. Ses ilk dokunuşta istenir, önceden indirilmez. */
export const browserAudio: CreateAudio = (source, emit) => {
  const audio = new Audio(String(source));
  const adapter = mediaAdapter(audio, emit);
  return {
    ...adapter,
    dispose() {
      adapter.dispose();
      // Süren indirme de bırakılır.
      audio.removeAttribute('src');
      audio.load();
    },
  };
};
