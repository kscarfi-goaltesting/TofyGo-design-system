import { createContext, useCallback, useContext, useSyncExternalStore } from 'react';
import type { MomentName } from '../names/moments.ts';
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
  /** Kanal kapalıyken de kısa bir örnek verir. "Dene" butonu bunu çağırır. Dönen sayı örneğin süresidir (ms), çalacak bir şey yoksa 0. */
  preview(channel: SoundChannel): number;
  /** Burada çalışan kanallar. */
  readonly channels: readonly SoundChannel[];
  /** Uygulamada olup bu cihazın yapamadığı kanallar: Safari titremez. Ayarda adı durur, yanında nedeni yazar. İki listede de olmayan kanalın satırı yoktur. */
  readonly missing?: readonly SoundChannel[] | undefined;
}

/** Anı duyuran ve hissettiren parça. Hazırını `@ds/player` verir; uygulama kendi nesnesini de verebilir. */
export interface Player {
  /** Anı başlatır. Dönen sayı, anın ne kadar süreceğidir (ms): duyulan sesin ya da titreşimin sonu. İkisi de olmayacaksa 0. */
  play(moment: MomentName): number;
  /** Süren anı kısa bir sönmeyle keser, bekleyen titreşimi bırakır. Kutlama atlanınca çağrılır. */
  stop?(): void;
  /** Ses ayarları. `SoundSettings` ve `SoundWelcome` buradan okur ve buraya yazar. */
  readonly settings?: SoundSettingsStore | undefined;
}

/** Sağlayıcının verdiği oynatıcı. Değeri `null` olan dal sessizdir: kutlamanın içindeki karakter böyle susar. */
export const PlayerContext = /* @__PURE__ */ createContext<Player | null>(null);

/**
 * Ses ve titreşim için tek istek: bir an. Kendi bileşeninizde de bunu kullanın: `const moment = useMoment()`, sonra `moment('correct')`.
 * Oynatıcı yoksa, İngilizce bir kelime çalarken ve çocuk konuşurken hiçbir şey olmaz ve 0 döner. `moment(null)` süren anı keser.
 */
export function useMoment(gate: Pick<SoundGate, 'get'> = soundGate): (moment: MomentName | null) => number {
  const player = useContext(PlayerContext);
  return useCallback(
    (moment) => {
      if (moment === null) player?.stop?.();
      return moment !== null && player && gate.get() === null ? player.play(moment) : 0;
    },
    [player, gate],
  );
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
