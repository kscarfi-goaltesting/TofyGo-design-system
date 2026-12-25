import type { CharacterMotion, CharacterPose } from '../names/character.ts';
import type { CommonProps } from './shared.ts';

export const characterStageSizes = ['sm', 'md', 'lg', 'xl'] as const;
export type CharacterStageSize = (typeof characterStageSizes)[number];

/** Karakterin sahnesi. Ekranda tek karakter ve tek hareket olur. */
export interface CharacterStageProps extends CommonProps {
  /** On altı hareketten biri. Hangisinin nerede kullanıldığı hareket sayfasında yazar. Yalnızca `pose` verilirse gerekmez. */
  motion?: CharacterMotion | undefined;
  /** Elinde pasaport, valiz ya da haritayla, ya da oturup beklerken. `motion` da verilirse önce hareket oynar, sonra karakter bu pozda kalır. */
  pose?: CharacterPose | undefined;
  /** 96, 160, 280 ya da 480 px. `xl` tam ekran içindir: saydam pay yer tutmaz, kısa ekranda küçülür. 96 px'ten küçük karakter yoktur. @default 'md' */
  size?: CharacterStageSize | undefined;
  /** Aynı hareketi yeniden oynatmak için değiştirilir. */
  playKey?: string | number | undefined;
  /** Çocuk okurken `true`: duran kare görünür. */
  paused?: boolean | undefined;
  /** Hareketten önce arayüzün bitmesi beklenir, milisaniye. */
  delay?: number | undefined;
  /** Duruşu anlatan bir cümle. Verilmezse hazır cümle okunur. Süsse boş dizgi verilir. */
  alt?: string | undefined;
  /** Karaktere dokununca selam verir. Yalnızca soru ve şık olmayan ekranda. Ödülü ve sayacı yoktur. */
  interactive?: boolean | undefined;
  /** Hareket bitince adıyla çalışır. */
  onEnd?: ((motion: CharacterMotion) => void) | undefined;
}
