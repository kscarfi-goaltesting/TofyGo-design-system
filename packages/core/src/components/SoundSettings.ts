import type { SoundSettingsStore } from '../logic/effects.ts';
import type { CommonProps } from './shared.ts';

/** Efekt, titreşim ve müziğin anahtarları. Yanlarındaki buton ne açılacağını önce duyurur. Kelimenin sesi bunlara bağlı değildir. */
export interface SoundSettingsProps extends CommonProps {
  /** Ayarları tutan yer. Verilmezse `AppProvider`'ın oynatıcısındaki kullanılır. */
  store?: SoundSettingsStore | undefined;
}
