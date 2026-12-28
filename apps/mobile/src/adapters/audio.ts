import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import type { CreateAudio } from '@ds/react-native';

// Telefon sessizdeyken de kelime duyulur: çocuk dinlemek için kendisi bastı.
void setAudioModeAsync({ playsInSilentMode: true });

/** Kelimeyi çalan parça. İlk dokunuşta kurulur; ses önceden indirilmez. */
export const createAudio: CreateAudio = (source, emit) => {
  const player = createAudioPlayer(source, { updateInterval: 100 });
  // iPhone, başa sarma bitmeden gelen "çal" komutunu yutabilir. Önce yerine varılır, sonra ses başlar.
  let target: number | null = null;
  let moving = false;
  let wanted = false;
  // Android biten sesi "yüklü değil" gösterir. Bu yüzden bir kez yüklendiği burada akılda tutulur.
  let loaded = false;
  const next = () => {
    if (moving) return;
    if (target === null) {
      if (wanted) player.play();
      return;
    }
    // Ses daha yüklenmediyse yüklendiği haberiyle yeniden sorulur.
    loaded ||= player.isLoaded;
    if (!loaded) return;
    const arrive = () => {
      moving = false;
      next();
    };
    moving = true;
    player.seekTo(target).then(arrive, arrive);
    target = null;
  };
  const watch = player.addListener('playbackStatusUpdate', (status) => {
    loaded = !status.error && (loaded || status.isLoaded);
    if (status.error) return emit({ type: 'error' });
    if (status.isLoaded) emit({ type: 'ready', duration: status.duration });
    if (target !== null) next();
    // Yer değişirken gelen haber eski yerindir.
    if (moving || target !== null) return;
    if (status.didJustFinish) {
      // Android durdurulmayan sesi, çubuk geri çekilince kendiliğinden sürdürür.
      wanted = false;
      player.pause();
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
      // `remove()` ses çözücüsünü açık bırakır. Android onlarcası birikince yeni ses çalmaz.
      player.release();
    },
  };
};
