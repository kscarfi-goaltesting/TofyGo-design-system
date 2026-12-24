import type { Stop } from './protocol.ts';
import type { Platform } from './device.ts';

export interface Result extends Stop {
  platform: Platform;
  /** `drawn` çizildi, `error` çizildi ama hata verdi, `silent` işaret gelmedi. */
  result: 'drawn' | 'error' | 'silent';
  seconds: number;
  screens: number;
  /** Hareketi durmadı: görüntü bir ara karedir. */
  moving?: boolean;
  errors?: string[];
}

/** Nedeni bilinen hatalar: iş bunlar için kırmızı bitmez, `sonuc.json` içinde yine yazar. */
export const known: Record<string, string> = {
  'audio-button--overview': 'Hikâye `<div>` çiziyor, telefonda HTML yoktur. Hikâye düzeltilince satır silinir.',
  'video-player--full': 'Hikâye `<div>` çiziyor, telefonda HTML yoktur. Hikâye düzeltilince satır silinir.',
};
