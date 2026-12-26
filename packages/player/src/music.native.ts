import { createAudioPlayer, type AudioSource } from 'expo-audio';
import { AppState } from 'react-native';
import { musicFiles } from '../generated/native/music.js';
import { mix, type Music, type MusicName, type Track } from './mix.ts';
import type { SoundPlayer } from './player.ts';

export type { Music, MusicName } from './mix.ts';
export { musicNames } from '../generated/music.js';

const files = musicFiles as Readonly<Record<MusicName, AudioSource>>;
/** Ses düzeyinin basamağı, ms. Telefonda düzey rampayla değil adımla değişir. */
const step = 20;

function trackOf(name: MusicName, lost: () => void): Track | undefined {
  const player = createAudioPlayer(files[name], { updateInterval: 60_000, keepAudioSessionActive: true });
  player.loop = true;
  player.volume = 0;
  player.play();
  let level = 0;
  let timer: ReturnType<typeof setInterval> | undefined;
  const app = AppState.addEventListener('change', (state) => {
    if (state === 'background') player.pause();
    if (state === 'active') player.play();
  });
  const end = () => {
    arrive();
    clearInterval(timer);
    watch.remove();
    app.remove();
    player.release();
  };
  let arrive = () => {};
  const ready = new Promise<void>((done) => (arrive = done));
  const watch = player.addListener('playbackStatusUpdate', ({ error, isLoaded }) => {
    if (isLoaded || error) arrive();
    if (!error) return;
    end();
    lost();
  });
  return {
    ready,
    to(goal, ms) {
      clearInterval(timer);
      const from = level;
      const start = Date.now();
      timer = setInterval(() => {
        const part = Math.min(1, (Date.now() - start) / ms);
        level = from + (goal - from) * part;
        player.volume = level;
        if (part === 1) clearInterval(timer);
      }, step);
    },
    end,
  };
}

/**
 * Müzik. Dosyaları yalnızca bu giriş içe aktarılınca uygulamaya girer ve ancak kanal açılınca yüklenir.
 * Kelime çalarken alçalır, kayıtta ve arka planda susar. Bir kez kurulur: `const music = createMusic(player)`, sonra `music.start(…)`.
 */
export const createMusic = (player: SoundPlayer): Music => mix(player, trackOf).music;
