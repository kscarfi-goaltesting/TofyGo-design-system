import { musicFiles } from '../generated/music.web.js';
import { mix, tracks, type Music, type MusicName, type Track } from './mix.ts';
import type { SoundPlayer } from './player.ts';
import { canHear, enter, wake } from './web/stage.ts';

export type { Music, MusicName } from './mix.ts';
export { musicNames } from '../generated/music.js';

const files = musicFiles as Readonly<Record<MusicName, string>>;
/** Kodlayıcının dosyanın başına koyduğu pay, sn. Çoğu tarayıcı kendisi atar; atmayanda döngü buradan başlar. */
const padding = 1024 / 48_000;

function trackOf(name: MusicName, lost: () => void): Track | undefined {
  const context = wake();
  if (!context) return undefined;
  const leave = enter(() => {});
  const stop = new AbortController();
  const level = context.createGain();
  level.gain.value = 0;
  level.connect(context.destination);
  let source: AudioBufferSourceNode | undefined;
  let goal: [level: number, ms: number] = [0, 0];

  // Yaklaşma eğrisi: yarıda kalan geçiş, vardığı düzeyden sürer. Doğru rampa kesilince eski düzeyine sıçrar.
  const glide = () => {
    const [to, ms] = goal;
    level.gain.setTargetAtTime(to, context.currentTime, ms / 4000);
  };
  const begin = async () => {
    const response = await fetch(files[name], { signal: stop.signal });
    if (!response.ok) throw new Error(name);
    const buffer = await context.decodeAudioData(await response.arrayBuffer());
    if (stop.signal.aborted) return;
    const length = tracks[name].duration / 1000;
    const from = Math.min(padding, Math.max(0, buffer.duration - length));
    source = Object.assign(context.createBufferSource(), { buffer, loop: true, loopStart: from, loopEnd: from + length });
    source.connect(level);
    source.start(0, from);
    glide();
  };
  const end = () => {
    stop.abort();
    source?.stop();
    level.disconnect();
    leave();
  };
  // Ağ koptuysa müzik gelmez, ekran etkilenmez.
  const ready = begin().catch(() => {
    if (stop.signal.aborted) return;
    end();
    lost();
  });

  return {
    ready,
    to(value, ms) {
      goal = [value, ms];
      if (source) glide();
    },
    end,
  };
}

/**
 * Müzik. Dosyaları yalnızca bu giriş içe aktarılınca pakete, kanal açılınca telefona iner.
 * Kelime çalarken alçalır, kayıtta ve arka planda susar. Bir kez kurulur: `const music = createMusic(player)`, sonra `music.start(…)`.
 */
export function createMusic(player: SoundPlayer): Music {
  const { music, update } = mix(player, trackOf);
  let leave: (() => void) | undefined;
  // Sahne ancak müzik açıkken tutulur; kapalıyken sayfada dinleyici kalmaz.
  const follow = () => {
    if (player.settings.get().music && canHear()) leave ??= enter((awake) => awake && update());
    else {
      leave?.();
      leave = undefined;
    }
  };
  player.settings.subscribe(follow);
  follow();
  return music;
}
