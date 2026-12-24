import type { WordName } from '@tofygo/art';
import type { AudioSource, CommonProps, ImageSource } from './shared.ts';

/** Dokununca dönen kelime kartı. */
export interface FlashCardProps extends CommonProps {
  /** Ön yüzdeki kelime. */
  text: string;
  /** TofyGo’nun kelime çizimi. */
  word?: WordName | undefined;
  /** Kendi görseliniz. */
  source?: ImageSource | undefined;
  /** Arka yüz: anlam ya da örnek cümle. */
  back: string;
  /** Arka yüz Türkçeyse `tr`. */
  backLang?: 'en' | 'tr' | undefined;
  /** Kelimenin sesi. Verilirse kartta dinle butonu çıkar. */
  audio?: AudioSource | undefined;
  /** Arka yüz mü görünüyor? Verilirse siz yönetirsiniz. */
  flipped?: boolean | undefined;
  /** İlk görünen arka yüz olsun mu? */
  defaultFlipped?: boolean | undefined;
  /** Kart dönünce çalışır: arka yüzde `true`, ön yüzde `false`. */
  onFlip?: ((flipped: boolean) => void) | undefined;
}
