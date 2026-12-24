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

/** Nedeni hikâyede olan hatalar, kimlik ve açıklama: iş bunlar için kırmızı bitmez, `sonuc.json` içinde yine yazar. Hikâye düzelince satır silinir. */
export const known: Record<string, string> = {};
