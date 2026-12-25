import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import type { MomentName } from '../names/moments.ts';
import type { CreateAudio } from './audio-player.ts';
import { soundGate, type SoundGate } from './sound-gate.ts';

/** Ayrı ayrı açılıp kapanan üç kanal. Öğretilen kelimenin sesi hiçbirine bağlı değildir. */
export const soundChannels = ['effects', 'haptics', 'music'] as const;
export type SoundChannel = (typeof soundChannels)[number];

/** Kanalların durumu. Üçü de kapalı başlar; kullanıcı açar. */
export interface SoundSettingsStore {
  get(): Readonly<Record<SoundChannel, boolean>>;
  set(change: Partial<Record<SoundChannel, boolean>>): void;
  /** Değişikliği haber verir. Dönen işlev dinlemeyi bırakır. */
  subscribe(listener: () => void): () => void;
  /**
   * Kanal kapalıyken de kısa bir örnek verir. "Dene" butonu bunu çağırır. Dönen sayı örneğin süresidir (ms), çalacak bir şey yoksa 0.
   * Dosya yoldaysa söz döner: ses başlayınca süresiyle biter, araya başka bir istek girerse 0 ile.
   */
  preview(channel: SoundChannel): number | Promise<number>;
  /** Burada çalışan kanallar. */
  readonly channels: readonly SoundChannel[];
  /** Uygulamada olup bu cihazın yapamadığı kanallar: Safari titremez. Ayarda adı durur, yanında nedeni yazar. İki listede de olmayan kanalın satırı yoktur. */
  readonly missing?: readonly SoundChannel[] | undefined;
}

/** Anı duyuran ve hissettiren parça. Hazırını `@ds/player` verir; uygulama kendi nesnesini de verebilir. */
export interface Player {
  /**
   * Anı başlatır. Dönen sayı, anın ne kadar süreceğidir (ms): duyulan sesin ya da titreşimin sonu. İkisi de olmayacaksa 0.
   * `still`: hareket azaltılmıştır, görüntü ilk karede tamamdır. An da ilk vuruşundan başlar, ses görüntünün gerisinde kalmaz.
   */
  play(moment: MomentName, still?: boolean): number;
  /** Bu an şimdi istenirse ne kadar sonra duyulabilir (ms): süren daha önemli an yerini verene kadar. Kutlama bu kadar bekler, sonra görüntüsüyle birlikte başlar. */
  wait?(moment: MomentName): number;
  /** Baştan yüklenmeyen anın sesini hazırlar. */
  load?(moment: MomentName): Promise<void>;
  /** Telefonun sessiz modu: kelime sessizde de duyulur, efekt ve müzik susar. Telefonda `AppProvider`, verilen `createAudio`yu bununla kendisi sarar. */
  aloud?(createAudio: CreateAudio): CreateAudio;
  /** Süren anı kısa bir sönmeyle keser, bekleyen titreşimi bırakır. Kutlama atlanınca çağrılır. */
  stop?(): void;
  /** Ses ayarları. `SoundSettings` ve `SoundWelcome` buradan okur ve buraya yazar. */
  readonly settings?: SoundSettingsStore | undefined;
}

/** Sağlayıcının verdiği oynatıcı. Değeri `null` olan dal sessizdir: kutlamanın içindeki karakter böyle susar. */
export const PlayerContext = /* @__PURE__ */ createContext<Player | null>(null);
/** Hareket azaltılmış mı? Sağlayıcı yanıtlar, an istendiği karede sorulur. */
export const StillContext = /* @__PURE__ */ createContext<() => boolean>(() => false);

/**
 * Ses ve titreşim için tek istek: bir an. Kendi bileşeninizde de bunu kullanın: `const moment = useMoment()`, sonra `moment('correct')`.
 * Oynatıcı yoksa, İngilizce bir kelime çalarken ve çocuk konuşurken hiçbir şey olmaz ve 0 döner. `moment(null)` süren anı keser.
 */
export function useMoment(gate: Pick<SoundGate, 'get'> = soundGate): (moment: MomentName | null) => number {
  const player = useContext(PlayerContext);
  const isStill = useContext(StillContext);
  return useCallback(
    (moment) => {
      if (moment === null) player?.stop?.();
      if (moment === null || !player || gate.get() !== null) return 0;
      return isStill() ? player.play(moment, true) : player.play(moment);
    },
    [player, gate, isStill],
  );
}

/** Yeni açılan sesin dosyası en çok bu kadar beklenir, ms. Daha geç duyulan ses başka bir dokunuşun cevabı sanılır. */
const soon = 1000;

/**
 * Anı sesi yüklenince ister. Ayarı şimdi açan kişinin cevabı böyle duyulur: dosyalar açılınca inmeye başlar.
 * Bir saniyede yüklenmezse hiç istenmez. Bileşen ekrandan kalksa da sürer.
 */
export function useMomentWhenLoaded(): (moment: MomentName) => void {
  const player = useContext(PlayerContext);
  const ask = useMoment();
  return (moment) => {
    if (!player?.load) return void ask(moment);
    let late = false;
    const timer = setTimeout(() => (late = true), soon);
    void player.load(moment).then(
      () => {
        clearTimeout(timer);
        if (!late) ask(moment);
      },
      () => clearTimeout(timer),
    );
  };
}

/**
 * Bu an, süren daha önemli bir anı bekliyor mu? Son doğru cevabın sesi bitmeden açılan kutlama onu bekler:
 * hemen istenen ezgi hiç çalmazdı. Bekleyen bileşen görüntüsünü de başlatmaz, ikisi birlikte başlar.
 */
export function useHeldMoment(moment: MomentName): boolean {
  const player = useContext(PlayerContext);
  const [held, setHeld] = useState(() => (player?.wait?.(moment) ?? 0) > 0);
  useEffect(() => {
    if (!held) return;
    const timer = setTimeout(() => setHeld(false), player?.wait?.(moment) ?? 0);
    return () => clearTimeout(timer);
  }, [held, player, moment]);
  return held;
}

const allOff: Readonly<Record<SoundChannel, boolean>> = { effects: false, haptics: false, music: false };
const nothingToHear = () => () => {};

/** Ses ayarlarını okur. Oynatıcı yoksa ya da ayarı yoksa `store` boştur ve üç kanal da kapalıdır. */
export function useSoundSettings(own?: SoundSettingsStore | undefined): { store: SoundSettingsStore | undefined; values: Readonly<Record<SoundChannel, boolean>> } {
  const player = useContext(PlayerContext);
  const store = own ?? player?.settings;
  const values = useSyncExternalStore(store ? store.subscribe : nothingToHear, store ? store.get : () => allOff, () => allOff);
  return { store, values };
}
