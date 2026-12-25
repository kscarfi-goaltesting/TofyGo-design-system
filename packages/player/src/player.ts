import { soundChannels, soundGate, systemClock, type Clock, type MomentName, type Player, type SoundChannel, type SoundGate, type SoundSettingsStore } from '@ds/core';
import { sounds } from './data.ts';
import { rare, samples, stopFade } from './rules.ts';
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
  /** Müzik bağlanınca `music` kanalı listeye girer. */
  addMusic(preview: () => number): void;
}
const insides = new WeakMap<object, Inside>();
export const insideOf = (player: object): Inside => insides.get(player) ?? { clock: systemClock, gate: soundGate, addMusic() {} };

/** Yükleme sırası: önce açılış, sonra listedeki sıra. Açılış uygulamayla birlikte çalar, bekleyemez. */
const filesOf = (moments: readonly string[]): string[] => moments.flatMap((moment) => sounds[moment as MomentName]?.files ?? []);
const preload = (): string[] => {
  const usual = Object.keys(sounds).filter((name) => !(rare as readonly string[]).includes(name));
  return [...new Set(filesOf(['app-open', ...usual]))];
};

export function buildPlayer<How>(parts: Parts<How>, { settings: saved, onSettingsChange }: PlayerOptions = {}, clock: Clock = systemClock, gate: SoundGate = soundGate): SoundPlayer {
  const { play, stop } = createTimeline(parts, clock, gate);
  const listeners = new Set<() => void>();
  let values = Object.fromEntries(soundChannels.map((channel) => [channel, saved?.[channel] === true])) as PlayerSettings;
  let previewMusic: (() => number) | undefined;
  let channels: readonly SoundChannel[] = [];
  let missing: readonly SoundChannel[] = [];
  let leave: (() => void) | undefined;
  let rest: unknown;

  const tell = () => listeners.forEach((listener) => listener());
  const count = () => {
    const has = { effects: Object.keys(sounds).length > 0, haptics: Object.keys(parts.feels).length > 0, music: previewMusic !== undefined };
    const works = { effects: parts.sound !== undefined, haptics: parts.haptic !== undefined, music: true };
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
      const next = { ...values };
      for (const channel of soundChannels) next[channel] = change[channel] ?? values[channel];
      if (soundChannels.every((channel) => next[channel] === values[channel])) return;
      if ((values.effects && !next.effects) || (values.haptics && !next.haptics)) stop();
      values = next;
      settle();
      tell();
      onSettingsChange?.(values);
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    preview(channel) {
      if (channel === 'music') return previewMusic?.() ?? 0;
      const heard = channel === 'effects';
      const moment = samples[channel].find((name) => !heard || sounds[name]) ?? samples[channel][0];
      const start = () => {
        listen();
        const length = play(moment, { effects: heard, haptics: !heard });
        clock.clearTimeout(rest);
        rest = clock.setTimeout(settle, length + stopFade);
        return length;
      };
      const sound = heard ? sounds[moment] : undefined;
      if (!sound) return start();
      // Dosya yoldayken buton beklemez: örneğin süresi veriden bellidir.
      void parts.sound?.load(sound.files[0]!).then(start);
      return parts.sound ? Math.ceil(sound.ends) : 0;
    },
    get channels() {
      return channels;
    },
    get missing() {
      return missing;
    },
  };

  const player: SoundPlayer = {
    play: (moment) => play(moment, values),
    stop,
    load: async (moment) => void (values.effects && (await Promise.all(filesOf([moment]).map((file) => parts.sound?.load(file))))),
    settings,
  };
  insides.set(player, {
    clock,
    gate,
    addMusic(preview) {
      previewMusic = preview;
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
