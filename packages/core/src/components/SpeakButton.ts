import type { SpeechPhase } from '../logic/speech.ts';
import type { CommonProps } from './shared.ts';
import type { SoundLevel } from './Waveform.ts';

export const speakButtonSizes = ['lg', 'xl'] as const;
export type SpeakButtonSize = (typeof speakButtonSizes)[number];
export const speakPhases = ['idle', 'asking', 'listening', 'processing', 'heard', 'not-heard', 'denied', 'unavailable'] as const satisfies readonly SpeechPhase[];

/** Dokun ve konuş. Basılı tutmak gerekmez. `useSpeech()` sonucu doğrudan verilir. */
export interface SpeakButtonProps extends CommonProps {
  /** Söylenecek yazı: "I like cats." */
  text: string;
  /** Konuşmanın hâli. `denied` ve `unavailable` suçlamadan başka bir yol önerir. */
  phase: SpeechPhase;
  /** İlk dokunuş: dinlemeye başlar. İzin ancak şimdi istenir. */
  onStart: () => void;
  /** İkinci dokunuş: söz bitti. */
  onStop: () => void;
  /** Sesin yüksekliği, 0 ile 1 arası. Halka bununla büyür. `useSpeech().level` de verilebilir. */
  level?: SoundLevel | undefined;
  /** İzin yokken ya da cihaz dinleyemezken görünen öbür yol. */
  onSkip?: (() => void) | undefined;
  /** Kaydın saklanıp saklanmadığını ebeveyne söyleyen cümle. Doğrusunu uygulama bilir; verilmezse hiçbir şey yazılmaz. */
  privacyNote?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: SpeakButtonSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
