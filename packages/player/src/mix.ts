import type { SoundGate } from '@ds/core';
import { music, musicNames } from '../generated/music.js';
import { insideOf, type SoundPlayer } from './player.ts';

export type MusicName = (typeof musicNames)[number];
/** Markanın parçaları. */
export const tracks = music as Readonly<Record<MusicName, { duration: number; level: number }>>;

/** Müzik kelimenin altında 12 dB iner: 80 ms'de iner, 400 ms'de geri gelir. */
const under = 10 ** (-12 / 20);
const down = 80;
const back = 400;
/** Bir parçadan ötekine, sessizlikten müziğe ve müzikten sessizliğe geçiş, ms. */
export const cross = 800;
/** "Dene" butonunun çaldığı süre, ms. */
const sample = 4000;

/** Çalan ya da yüklenen parça. Sessiz başlar, düzeyini `to` ile alır. */
export interface Track {
  /** Parça hemen başlamadıysa çalmaya başlayınca çözülür. */
  ready?: Promise<unknown> | undefined;
  to(level: number, ms: number): void;
  end(): void;
}

export interface Music {
  /** Parçayı döngüde çalar. Başka bir parça çalıyorsa yumuşak geçer. Müzik kapalıysa istek akılda kalır, açılınca başlar. */
  start(name: MusicName): void;
  /** Müziği söndürür. */
  stop(): void;
}

const levelAt = (gate: SoundGate): number => {
  const turn = gate.get();
  return turn === null ? 1 : turn === 'word' ? under : 0;
};

/**
 * İki platformun ortak yarısı: hangi parça, hangi düzeyde. `open` parçayı açar; cihaz daha hazır değilse boş döner.
 * Parça inmezse `lost` çağrılır, sonraki istek yeniden dener.
 */
export function mix(player: SoundPlayer, open: (name: MusicName, lost: () => void) => Track | undefined): { music: Music; update: () => void } {
  const { clock, gate, addMusic, onTurn } = insideOf(player);
  let wish: MusicName | undefined;
  let trial: MusicName | undefined;
  let now: { name: MusicName; track: Track } | undefined;
  let timer: unknown;
  let hushed: unknown;

  const update = () => {
    const name = trial ?? (player.settings.get().music ? wish : undefined);
    if (name === now?.name) return;
    const old = now?.track;
    if (old) {
      old.to(0, cross);
      clock.setTimeout(() => old.end(), cross);
    }
    const track = name && open(name, () => now?.track === track && (now = undefined));
    now = name && track ? { name, track } : undefined;
    now?.track.to(levelAt(gate), cross);
  };
  player.settings.subscribe(update);
  const settle = () => {
    clock.clearTimeout(hushed);
    now?.track.to(levelAt(gate), gate.get() === null ? back : down);
  };
  gate.subscribe(settle);
  // Kayıt "sıra sende" bitince açılır: müzik ondan önce susar, sönüşü kaydın başına girmez. Kayıt açılmazsa geri gelir.
  onTurn((length) => {
    now?.track.to(0, down);
    clock.clearTimeout(hushed);
    hushed = clock.setTimeout(settle, length + back);
  });
  const rest = () => {
    clock.clearTimeout(timer);
    if (trial === undefined) return;
    trial = undefined;
    update();
  };
  const preview = () => {
    if (now) return sample;
    trial = musicNames[0];
    update();
    const mine = trial;
    // Örneğin süresi parça duyulunca başlar: yavaş ağda indirme yarıda kesilmez.
    const run = () => {
      if (trial !== mine || !now) return 0;
      timer = clock.setTimeout(rest, sample);
      return sample;
    };
    const { ready } = (now as { track: Track } | undefined)?.track ?? {};
    return ready ? ready.then(run) : run();
  };
  // Müziği olmayan markada kanal da yoktur.
  if (musicNames.length) addMusic(preview, rest);

  return {
    update,
    music: {
      start(name) {
        wish = name in tracks ? name : undefined;
        update();
      },
      stop() {
        wish = undefined;
        update();
      },
    },
  };
}
