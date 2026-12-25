import type { Clock, MomentName, SoundGate, TimerHandle } from '@ds/core';
import { feelOf, sounds, type Beat, type Feels } from './data.ts';
import { beatHold, cutFade, echo, holds, rankOf, stopFade } from './rules.ts';

/** Çalmakta olan ses. */
export interface Voice {
  /** Sesin kulağa varma gecikmesi, ms. Bluetooth kulaklıkta büyür. Titreşim onu beklemez. */
  late: number;
  /** Sesi verilen sürede söndürüp bitirir. */
  fade(ms: number): void;
}

/** Sesin çıktığı yer: tarayıcıda Web Audio, telefonda expo-audio, testte kayıtçı. */
export interface SoundOutput {
  /** Dosyaları verilen sırayla yüklemeye başlar. İkinci çağrı bir şey yapmaz. */
  open(files: readonly string[]): void;
  /** Yüklenen her şeyi bırakır. */
  close(): void;
  /** Kanal kapalıyken tek dosyayı yükler. Dokunuşun içinden çağrılır. */
  load(file: string): Promise<unknown>;
  /** Dosya hazırsa hemen çalar. Değilse beklemez, bir sonraki sefere yükler. */
  play(file: string, gain: number): Voice | undefined;
}

/**
 * Cihazın verebildikleri. Olmayan parça yazılmaz, o kanal o cihazda yoktur.
 * Yeni an eskisinden önce başlar, sonra eskisi kesilir. Eskiyi kesmek yeniye dokunmaz.
 */
export interface Parts<How> {
  sound?: SoundOutput | undefined;
  /** Titreşimi hemen başlatır ve bekleyen vuruşları bırakan işlevi döndürür. */
  haptic?: ((beats: readonly Beat<How>[], clock: Clock) => (() => void) | undefined) | undefined;
  /** Cihazın kendi vuruşları. */
  feels: Feels<How>;
  /** Başlayan her anı not eder. Dönen işlev an kesilince çağrılır. */
  watch?: ((moment: MomentName, length: number, file: string | undefined, feel: string | undefined) => () => void) | undefined;
}

interface Running {
  moment: MomentName;
  at: number;
  length: number;
  /** `keep`: başlamış tek vuruş yarıda kesilmez. */
  end(fade: number, keep: boolean): void;
}

/** Tek zaman çizgisi: ses ile titreşim aynı çağrıda başlar, birlikte kesilir. Aynı anda tek an sürer. */
export function createTimeline<How>({ sound, haptic, feels, watch }: Parts<How>, clock: Clock, gate: Pick<SoundGate, 'get'>) {
  const turns = new Map<MomentName, number>();
  let running: Running | undefined;
  /** Yerini devreden ama daha susmamış anlar ve susacakları zamanlayıcı. */
  const leaving = new Map<Running, TimerHandle>();
  const end = (one: Running, fade: number, keep = false) => {
    clock.clearTimeout(leaving.get(one));
    leaving.delete(one);
    one.end(fade, keep);
  };
  const endAll = (fade: number, keep = false) => {
    leaving.forEach((_timer, one) => end(one, fade, keep));
    if (running) end(running, fade, keep);
    running = undefined;
  };

  /** Çeşitler sırayla döner. Yalnızca az önce çalan yüklüyse ses yinelenmez, bu kez susar. */
  const voiceOf = (moment: MomentName): { file: string; voice: Voice } | undefined => {
    const { files = [], gain = 1 } = sounds[moment] ?? {};
    const last = turns.get(moment) ?? -1;
    for (let step = 1; step <= Math.max(1, last < 0 ? files.length : files.length - 1); step++) {
      const turn = (last + step) % files.length;
      const file = files[turn];
      const voice = file && sound?.play(file, gain);
      if (!voice) continue;
      turns.set(moment, turn);
      return { file, voice };
    }
    return undefined;
  };

  return {
    /** Anı başlatır, süresini döndürür (ms). Çalmayacaksa süren anı bozmaz ve 0 döndürür. */
    play(moment: MomentName, on: { effects: boolean; haptics: boolean }): number {
      if (gate.get() !== null) return 0;
      const at = clock.now();
      if (running) {
        const age = at - running.at;
        if (running.moment === moment && age < echo) return running.length;
        if (age < holds(running.moment, running.length, moment)) return 0;
      }
      const feel = on.haptics ? feelOf[moment] : undefined;
      const beats = feel === undefined ? undefined : feels[feel];
      const drop = beats && haptic?.(beats, clock);
      const heard = on.effects ? voiceOf(moment) : undefined;
      if (!drop && !heard) return 0;
      // Eşit gelen, yerini kendi ilk vuruşunda alır: birlikte dolan dört becerinin dört notası da duyulur ve hissedilir.
      const first = (heard ? sounds[moment]!.first : beats![0]![0]) ?? 0;
      const before = running;
      if (before && first > 0 && rankOf(moment) === rankOf(before.moment)) leaving.set(before, clock.setTimeout(() => end(before, cutFade), first));
      // Ekran geçişinin titreşimi yoktur: onu başlatan butonun tıkı tamamlanır.
      else endAll(cutFade, !drop);
      const [last, how] = (drop && beats?.at(-1)) || [0, 0];
      const felt = drop ? last + (typeof how === 'number' ? how : beatHold) : 0;
      const length = Math.ceil(Math.max(felt, heard ? sounds[moment]!.ends + heard.voice.late : 0));
      const cut = watch?.(moment, length, heard?.file, drop && feel);
      running = {
        moment,
        at,
        length,
        end(fade, keep) {
          heard?.voice.fade(fade);
          if (!keep || beats?.length !== 1) drop?.();
          cut?.();
        },
      };
      return length;
    },
    /** Süren daha önemli an yerini verene kadar kalan, ms. */
    wait(moment: MomentName): number {
      return running && gate.get() === null ? Math.max(0, running.at + holds(running.moment, running.length, moment) - clock.now()) : 0;
    },
    stop: () => endAll(stopFade),
  };
}
