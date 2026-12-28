import type { SpeechPhase } from '../logic/speech.ts';
import type { CommonProps } from './shared.ts';
import type { SoundLevel } from './Waveform.ts';

export const speakButtonSizes = ['lg', 'xl'] as const;
export type SpeakButtonSize = (typeof speakButtonSizes)[number];
export const speakPhases = ['idle', 'asking', 'listening', 'processing', 'heard', 'not-heard', 'denied', 'unavailable', 'noisy', 'offline'] as const satisfies readonly SpeechPhase[];

/** Dokun ve konuş. Basılı tutmak gerekmez. `useSpeech()` sonucu doğrudan verilir: sesler, beklemeler ve sıraları ondadır. */
export interface SpeakButtonProps extends CommonProps {
  /** Söylenecek yazı: "I like cats." */
  text: string;
  /** Konuşmanın hâli. İzin, mikrofon, gürültü ve bağlantı ayrı ayrı anlatılır; hiçbiri yanlış cevap değildir. */
  phase: SpeechPhase;
  /** Arka arkaya kaç kez duyulmadı. Yardım bununla artar: örnek yeniden çalar, sonra yavaş çalar ve kelime parçalanır, sonra başka bir yol önerilir. */
  misses?: number | undefined;
  /** Örneği çalar. Duyulmayınca kendiliğinden istenir; ikincide yavaş. */
  onSample?: ((speed: 'normal' | 'slow') => void) | undefined;
  /** Kelimenin parçaları: `['um', 'brel', 'la']`. İkinci kez duyulmayınca mikrofonun altında ayrı ayrı görünür. Ekranda `WordCard` varsa parçaları o gösterir, burada verilmez. */
  parts?: readonly string[] | undefined;
  /** İlk dokunuş: dinlemeye başlar. İzin ancak şimdi istenir. */
  onStart: () => void;
  /** İkinci dokunuş: söz bitti. */
  onStop: () => void;
  /** Sesin yüksekliği, 0 ile 1 arası. Halka bununla büyür. `useSpeech().level` de verilebilir. */
  level?: SoundLevel | undefined;
  /** Öbür yol. Mikrofon kullanılamıyorken ve üçüncü kez duyulmayınca görünür. */
  onSkip?: (() => void) | undefined;
  /** Kaydın saklanıp saklanmadığını ebeveyne söyleyen cümle. Doğrusunu uygulama bilir; verilmezse hiçbir şey yazılmaz. */
  privacyNote?: string | undefined;
  /**
   * Çocuk konuşurken karakter mikrofonun yanında dinler. Yer baştan ayrılmaz: boyu o an yanında kalan boşluktur, dar kalırsa hiç gelmez.
   * Yetişkin ekranında ve karakteri olmayan markada yoktur. İstenmezse `false`.
   * @default true
   */
  character?: boolean | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: SpeakButtonSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
