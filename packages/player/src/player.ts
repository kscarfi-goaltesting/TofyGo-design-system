import { soundChannels, soundGate, systemClock, type Clock, type MomentName, type Player, type SoundChannel, type SoundGate, type SoundSettingsStore } from '@ds/core';
import { sounds } from './data.ts';
import { rare, stopFade } from './rules.ts';
import { createTimeline, type Parts } from './timeline.ts';

/** Üç kanal ayrı ayrı açılır. Öğretilen kelimenin sesi hiçbirine bağlı değildir. */
export type PlayerSettings = Record<SoundChannel, boolean>;

export interface PlayerOptions {
  /** Kullanıcının saklanan seçimi. Verilmeyen kanal kapalıdır. */
  settings?: Partial<PlayerSettings> | undefined;
  /** Kullanıcı bir kanalı açıp kapatınca çalışır. Uygulama seçimi burada saklar. */
  onSettingsChange?: ((settings: PlayerSettings) => void) | undefined;
}

/** `AppProvider`'ın `player` değeri. Ayarları `SoundSettings` ve `SoundWelcome` da buradan okur. */
export interface SoundPlayer extends Player {
  stop(): void;
  wait(moment: MomentName): number;
  /**
   * Anın sesini yükler; dönen söz bitince `play` ilk seferde duyulur. Efekt kapalıyken bir şey inmez.
   * Yalnızca baştan yüklenmeyen ses için gerekir: imzalar, telefonda bir de karakterin kendi sesleri.
   */
  load(moment: MomentName): Promise<void>;
  readonly settings: SoundSettingsStore;
}

/** Müziğin oynatıcıdan istedikleri. Uygulama bunu görmez. */
export interface Inside {
  clock: Clock;
  gate: SoundGate;
  /** Müzik bağlanınca `music` kanalı listeye girer. `rest` süren müzik örneğini bitirir. */
  addMusic(preview: () => number | Promise<number>, rest: () => void): void;
  /** "Sıra sende" başlayınca çağrılır, süresiyle (ms): müzik kayıttan önce susar. */
  onTurn(listener: (length: number) => void): void;
}
const insides = new WeakMap<object, Inside>();
export const insideOf = (player: object): Inside => insides.get(player) ?? { clock: systemClock, gate: soundGate, addMusic() {}, onTurn() {} };

/** Yükleme sırası: önce açılış, sonra listedeki sıra. Açılış uygulamayla birlikte çalar, bekleyemez. */
const filesOf = (moments: readonly string[]): string[] => moments.flatMap((moment) => sounds[moment as MomentName]?.files ?? []);
const preload = (): string[] => {
  const usual = Object.keys(sounds).filter((name) => !(rare as readonly string[]).includes(name));
  return [...new Set(filesOf(['app-open', ...usual]))];
};

export function buildPlayer<How>(parts: Parts<How>, { settings: saved, onSettingsChange }: PlayerOptions = {}, clock: Clock = systemClock, gate: SoundGate = soundGate): SoundPlayer {
  const { play, stop, wait } = createTimeline(parts, clock, gate);
  const listeners = new Set<() => void>();
  const turns = new Set<(length: number) => void>();
  const each = (of: (channel: SoundChannel) => boolean) => Object.fromEntries(soundChannels.map((channel) => [channel, of(channel)])) as PlayerSettings;
  let values = each((channel) => saved?.[channel] === true);
  let previewMusic: (() => number | Promise<number>) | undefined;
  let restMusic: (() => void) | undefined;
  /** Son istenen örnek. Geç inen dosya, vazgeçilen örneği çalmaz. */
  let asked = 0;
  let channels: readonly SoundChannel[] = [];
  let missing: readonly SoundChannel[] = [];
  let leave: (() => void) | undefined;
  let rest: unknown;

  const tell = () => listeners.forEach((listener) => listener());
  const count = () => {
    const has = { effects: Object.keys(sounds).length > 0, haptics: Object.keys(parts.feels).length > 0, music: previewMusic !== undefined };
    const works = { effects: parts.sound, haptics: parts.haptic, music: true };
    channels = soundChannels.filter((channel) => has[channel] && works[channel]);
    missing = soundChannels.filter((channel) => has[channel] && !works[channel]);
  };
  /** Kelime ya da kayıt başlayınca süren an söner. */
  const listen = () => (leave ??= gate.subscribe(() => gate.get() !== null && stop()));
  /** Kapalı kanal ağa ve belleğe dokunmaz. İkisi de kapalıysa hiçbir dinleyici kalmaz. */
  const settle = () => {
    clock.clearTimeout(rest);
    if (values.effects) parts.sound?.open(preload());
    else parts.sound?.close();
    if (values.effects || values.haptics) return void listen();
    leave?.();
    leave = undefined;
  };

  const settings: SoundSettingsStore = {
    get: () => values,
    set(change) {
      restMusic?.();
      const next = each((channel) => change[channel] ?? values[channel]);
      if (soundChannels.every((channel) => next[channel] === values[channel])) return;
      asked++;
      if ((values.effects && !next.effects) || (values.haptics && !next.haptics)) stop();
      values = next;
      settle();
      tell();
      // Saklama yeri kapalıysa (gizli pencere, dolu bellek) seçim yine de geçerlidir: hata bildirilir, ekran sürer.
      try {
        onSettingsChange?.(values);
      } catch (error) {
        clock.setTimeout(() => {
          throw error;
        }, 0);
      }
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    preview(channel) {
      const mine = ++asked;
      if (channel === 'music') return previewMusic?.() ?? 0;
      restMusic?.();
      const heard = channel === 'effects';
      // Örnek: markanın açılış sesi. Açılış sesi olmayan markada ve titreşimde doğru cevabınki.
      const moment = heard && sounds['app-open'] ? 'app-open' : 'correct';
      const start = () => {
        listen();
        const length = play(moment, { effects: heard, haptics: !heard });
        clock.clearTimeout(rest);
        rest = clock.setTimeout(settle, length + stopFade);
        return length;
      };
      const ready = start();
      const file = heard ? sounds[moment]?.files[0] : undefined;
      if (ready > 0 || !file || !parts.sound) return ready;
      // Kapalı kanalın dosyası daha yoldadır: ses şimdi kapanırsa inen dosya atılır ve örnek hiç duyulmaz.
      clock.clearTimeout(rest);
      return parts.sound.load(file).then(() => (mine === asked ? start() : 0));
    },
    get channels() {
      return channels;
    },
    get missing() {
      return missing;
    },
  };

  const player: SoundPlayer = {
    play(moment, still) {
      const length = play(moment, values, still);
      if (length > 0 && moment === 'your-turn') turns.forEach((listener) => listener(length));
      return length;
    },
    wait,
    stop() {
      asked++;
      restMusic?.();
      stop();
      // Örnek için açılmış ses de kapanır.
      if (!values.effects) {
        clock.clearTimeout(rest);
        rest = clock.setTimeout(settle, stopFade);
      }
    },
    load: async (moment) => void (values.effects && (await Promise.all(filesOf([moment]).map((file) => parts.sound?.load(file))))),
    settings,
  };
  insides.set(player, {
    clock,
    gate,
    onTurn: (listener) => void turns.add(listener),
    addMusic(preview, rest) {
      previewMusic = preview;
      restMusic = rest;
      count();
      // Açık bir ayar ekranı yeni kanalı görsün: değerler aynı, nesne yeni.
      values = { ...values };
      tell();
    },
  });
  count();
  settle();
  return player;
}
