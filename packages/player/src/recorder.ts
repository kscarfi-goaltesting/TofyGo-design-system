import { soundGate, systemClock, type Clock, type MomentName, type SoundGate } from '@ds/core';
import { android, ios, soundBeats, sounds, web, type Feels } from './data.ts';
import { buildPlayer, type PlayerOptions, type SoundPlayer } from './player.ts';

/** Bir anda olup biten. Yerler anın başından sayılır, ms. */
export interface RecordedPart {
  /** Sesin dosyası ya da hissin adı. */
  name: string;
  /** Vuruşların yeri. Vuruşu olmayan seste boştur. */
  beats: readonly number[];
}
export interface RecordedEvent {
  /** Kayıt açıldığından beri geçen süre, ms. */
  at: number;
  moment: MomentName;
  /** Oynatıcının döndürdüğü süre, ms. */
  length: number;
  sound?: RecordedPart;
  /** `how`: her vuruşun biçimi. Tarayıcıda süresi (ms), telefonda hazır stilin adı. */
  haptic?: RecordedPart & { how: readonly unknown[] };
  /** An bitmeden kesildiyse ne zaman: başka bir an, kelime, kayıt ya da `stop`. */
  cut?: number;
}
export interface RecorderOptions extends PlayerOptions {
  /** Testin saati. Verilmezse cihazınki; sahte zamanlayıcılar onu da yönetir. */
  clock?: Clock | undefined;
  gate?: SoundGate | undefined;
  /** Titreşimi hangi cihazın vuruşlarıyla not etsin? */
  device?: 'web' | 'ios' | 'android' | undefined;
}
export interface Recorder extends SoundPlayer {
  /** Duyulan ve hissedilen her an, sırasıyla. Susturulan an burada yoktur. */
  readonly events: readonly RecordedEvent[];
  clear(): void;
}

const devices: Readonly<Record<string, Feels<unknown>>> = { web, ios, android };

/**
 * Testin oynatıcısı: ses çıkarmaz, titremez, olanı not eder. Kuralları `createPlayer` ile aynıdır, çünkü aynı zaman çizgisidir.
 * Efekt ve titreşim açık başlar: `<AppProvider player={recorder}>`, sonra `recorder.events`.
 */
export function createRecorder({ clock = systemClock, gate = soundGate, device = 'web', settings, ...options }: RecorderOptions = {}): Recorder {
  const events: RecordedEvent[] = [];
  const start = clock.now();
  const feels = devices[device]!;
  const player = buildPlayer(
    {
      sound: { open() {}, close() {}, load: () => Promise.resolve(), play: () => ({ late: 0, fade() {} }) },
      haptic: () => () => {},
      feels,
      watch(moment, length, lead, file, feel) {
        const event: RecordedEvent = { at: clock.now() - start, moment, length };
        if (file) event.sound = { name: file, beats: (soundBeats[moment] ?? []).map((beat) => beat - lead) };
        if (feel) event.haptic = { name: feel, beats: feels[feel]!.map(([at]) => at - lead), how: feels[feel]!.map(([, how]) => how) };
        events.push(event);
        return () => {
          const now = clock.now() - start;
          if (now < event.at + length) event.cut = now;
        };
      },
    },
    { settings: { effects: Object.keys(sounds).length > 0, haptics: true, ...settings }, ...options },
    clock,
    gate,
  );
  return Object.assign(player, { events, clear: () => void events.splice(0) });
}
