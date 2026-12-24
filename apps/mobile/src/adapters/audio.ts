import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import type { CreateAudio } from '@tofygo/react-native';

// Telefon sessizdeyken de kelime duyulur: çocuk dinlemek için kendisi bastı.
void setAudioModeAsync({ playsInSilentMode: true });

/** Kelimeyi çalan parça. İlk dokunuşta kurulur; ses önceden indirilmez. */
export const createAudio: CreateAudio = (source, emit) => {
  const player = createAudioPlayer(source, { updateInterval: 100 });
  const watch = player.addListener('playbackStatusUpdate', (status) => {
    if (status.error) return emit({ type: 'error' });
    if (status.isLoaded) emit({ type: 'ready', duration: status.duration });
    if (status.didJustFinish) return emit({ type: 'ended' });
    if (status.playing) emit(status.isBuffering ? { type: 'waiting' } : { type: 'playing' });
    emit({ type: 'time', position: status.currentTime });
  });
  return {
    play: () => player.play(),
    pause: () => player.pause(),
    seek: (position) => void player.seekTo(position),
    setRate: (rate) => player.setPlaybackRate(rate),
    dispose: () => {
      watch.remove();
      player.remove();
    },
  };
};
