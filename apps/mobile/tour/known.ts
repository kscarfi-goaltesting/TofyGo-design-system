import type { Stop } from './protocol.ts';
import type { Platform } from './device.ts';

export interface Result extends Stop {
  /** `android-dar`: aynı emülatör, 360 dp ekran ve yüzde 200 yazı. */
  platform: Platform | 'android-dar';
  /** `drawn` çizildi, `error` çizildi ama hata verdi, `silent` işaret gelmedi. */
  result: 'drawn' | 'error' | 'silent';
  seconds: number;
  screens: number;
  /** Hareketi durmadı: görüntü bir ara karedir. */
  moving?: boolean;
  /** Ekran önceki hikâyedekiyle birebir aynı kaldı: ya iki hikâye aynı görünüyordur ya da telefon yenisini çizmemiştir. */
  same?: boolean;
  errors?: string[];
}

const html = 'Hikâye `<div>` çiziyor, telefonda HTML yoktur.';
const sorted = 'Örnek kod `toSorted()` kullanıyor, telefonun JavaScript motoru (Hermes) onu bilmez. Karşılığı `[...liste].sort()`.';

/** Nedeni hikâyede olan hatalar: iş bunlar için kırmızı bitmez, `sonuc.json` içinde yine yazar. Hikâye düzelince satır silinir. */
export const known: Record<string, string> = {
  'audio-button--overview': html,
  'video-player--full': html,
  'table--default': sorted,
  'table--selecting': sorted,
  'table--overview': sorted,
  'ekranlar-ogretmen-paneli--default': sorted,
};
