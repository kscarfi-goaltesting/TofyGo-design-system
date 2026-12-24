import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import type { CreateAudio } from '@tofygo/react-native';

// Telefon sessizdeyken de kelime duyulur: çocuk dinlemek için kendisi bastı.
void setAudioModeAsync({ playsInSilentMode: true });

/** Kelimeyi çalan parça. İlk dokunuşta kurulur; ses önceden indirilmez. */
export const createAudio: CreateAudio = (source, emit) => {
  const player = createAudioPlayer(source, { updateInterval: 100 });
  // iPhone, başa sarma bitmeden gelen "çal" komutunu yutabilir. Önce yerine varılır, sonra ses başlar.
  let target: number | null = null;
  let moving = false;
  let wanted = false;
  const next = () => {
    if (moving) return;
    if (target === null) {
      if (wanted) player.play();
      return;
    }
    // Ses daha yüklenmediyse yüklendiği haberiyle yeniden sorulur.
    if (!player.isLoaded) return;
    const arrive = () => {
      moving = false;
      next();
    };
    moving = true;
    player.seekTo(target).then(arrive, arrive);
    target = null;
  };
  const watch = player.addListener('playbackStatusUpdate', (status) => {
    if (status.error) return emit({ type: 'error' });
    if (status.isLoaded) emit({ type: 'ready', duration: status.duration });
    if (target !== null) next();
    // Yer değişirken gelen haber eski yerindir.
    if (moving || target !== null) return;
    if (status.didJustFinish) {
      wanted = false;
      return emit({ type: 'ended' });
    }
    if (status.playing) emit(status.isBuffering ? { type: 'waiting' } : { type: 'playing' });
    emit({ type: 'time', position: status.currentTime });
  });
  return {
    play: () => {
      wanted = true;
      next();
    },
    pause: () => {
      wanted = false;
      player.pause();
    },
    seek: (position) => {
      target = position;
      next();
    },
    setRate: (rate) => player.setPlaybackRate(rate),
    dispose: () => {
      wanted = false;
      target = null;
      watch.remove();
      player.remove();
    },
  };
};
