import type { TofyMotion, TofyPose } from '../names/tofy.ts';
import type { CommonProps } from './shared.ts';

export const tofyStageSizes = ['sm', 'md', 'lg', 'xl'] as const;
export type TofyStageSize = (typeof tofyStageSizes)[number];

/** Tofy'nin sahnesi. Ekranda tek Tofy ve tek hareket olur. */
export interface TofyStageProps extends CommonProps {
  /** On altı hareketten biri. Hangisinin nerede kullanıldığı hareket sayfasında yazar. Yalnızca `pose` verilirse gerekmez. */
  motion?: TofyMotion | undefined;
  /** Elinde pasaport, valiz ya da haritayla, ya da oturup beklerken. `motion` da verilirse önce hareket oynar, sonra Tofy bu pozda kalır. */
  pose?: TofyPose | undefined;
  /** 96, 160, 280 ya da 480 px. `xl` tam ekran içindir: saydam pay yer tutmaz, kısa ekranda küçülür. 96 px'ten küçük Tofy yoktur. */
  size?: TofyStageSize | undefined;
  /** Aynı hareketi yeniden oynatmak için değiştirilir. */
  playKey?: string | number | undefined;
  /** Çocuk okurken `true`: duran kare görünür. */
  paused?: boolean | undefined;
  /** Hareketten önce arayüzün bitmesi beklenir, milisaniye. */
  delay?: number | undefined;
  /** Duruşu anlatan bir cümle. Verilmezse hazır cümle okunur. Süsse boş dizgi verilir. */
  alt?: string | undefined;
  /** Tofy'ye dokununca selam verir. Yalnızca soru ve şık olmayan ekranda. Ödülü ve sayacı yoktur. */
  interactive?: boolean | undefined;
  /** Hareket bitince adıyla çalışır. */
  onEnd?: ((motion: TofyMotion) => void) | undefined;
}
