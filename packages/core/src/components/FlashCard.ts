import type { WordName } from '@tofygo/art';
import type { AudioSource, CommonProps, ImageSource } from './shared.ts';

/** Dokununca dönen kelime kartı. */
export interface FlashCardProps extends CommonProps {
  /** Ön yüzdeki kelime. */
  text: string;
  word?: WordName | undefined;
  source?: ImageSource | undefined;
  /** Arka yüz: anlam ya da örnek cümle. */
  back: string;
  /** Arka yüz Türkçeyse `tr`. */
  backLang?: 'en' | 'tr' | undefined;
  audio?: AudioSource | undefined;
  flipped?: boolean | undefined;
  defaultFlipped?: boolean | undefined;
  onFlip?: ((flipped: boolean) => void) | undefined;
}
