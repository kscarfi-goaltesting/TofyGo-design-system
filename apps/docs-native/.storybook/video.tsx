import type { CreateVideo } from '@ds/react-native';

/** Önizlemenin video katmanı: telefonda expo-video'nun yaptığını burada tarayıcının video öğesi yapar. */
export const createVideo: CreateVideo = (source, emit) => {
  const video = document.createElement('video');
  const life = new AbortController();
  const on = (name: keyof HTMLMediaElementEventMap, tell: () => void) => video.addEventListener(name, tell, { signal: life.signal });
  on('durationchange', () => emit({ type: 'ready', duration: video.duration }));
  on('playing', () => emit({ type: 'playing' }));
  on('waiting', () => emit({ type: 'waiting' }));
  on('timeupdate', () => emit({ type: 'time', position: video.currentTime }));
  on('ended', () => emit({ type: 'ended' }));
  on('error', () => emit({ type: 'error' }));
  video.src = String(source);
  video.playsInline = true;
  Object.assign(video.style, { width: '100%', height: '100%', objectFit: 'contain' });
  return {
    view: <div ref={(box) => box?.append(video)} style={{ width: '100%', height: '100%' }} />,
    // Reddedilen oynatmayı `error` olayı zaten söyler.
    play: () => void video.play().catch(() => {}),
    pause: () => video.pause(),
    seek: (position) => {
      video.currentTime = position;
    },
    setRate: (rate) => {
      video.playbackRate = rate;
    },
    setMuted: (muted) => {
      video.muted = muted;
    },
    fullScreen: () => void video.requestFullscreen(),
    dispose: () => {
      life.abort();
      video.removeAttribute('src');
      video.load();
    },
  };
};
