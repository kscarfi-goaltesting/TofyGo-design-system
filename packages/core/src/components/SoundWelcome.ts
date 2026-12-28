import type { SoundSettingsStore } from '../logic/effects.ts';
import type { CommonProps } from './shared.ts';

export const soundWelcomeSizes = ['md', 'full'] as const;
export type SoundWelcomeSize = (typeof soundWelcomeSizes)[number];

/**
 * İlk açılıştaki tek soru: sesler açılsın mı? Çocuk önce bir örnek duyar, sonra seçer. Seçim ayarlardan değişir.
 * Oynatıcıda efekt sesi yoksa çizilmez, `onDone(false)` hemen çalışır.
 */
export interface SoundWelcomeProps extends CommonProps {
  /** Seçimden sonra çalışır. Açıldıysa `true`. */
  onDone: (on: boolean) => void;
  /**
   * Yer. `full` bütün ekranı kaplar, `md` başka bir ekranın içinde kart olarak durur.
   * @default 'full'
   */
  size?: SoundWelcomeSize | undefined;
  /** Ayarları tutan yer. Verilmezse `AppProvider`'ın oynatıcısındaki kullanılır. */
  store?: SoundSettingsStore | undefined;
}
