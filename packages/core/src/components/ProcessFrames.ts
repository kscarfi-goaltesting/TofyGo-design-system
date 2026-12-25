import type { SceneName, WordName } from '@ds/art';
import type { CommonProps, ImageSource } from './shared.ts';

export const processFramesSizes = ['md', 'lg'] as const;
export type ProcessFramesSize = (typeof processFramesSizes)[number];

export interface ProcessFrame {
  /** Değişmeyen kimlik. */
  id: string;
  /** Kendi görseliniz. */
  source?: ImageSource | undefined;
  /** Markanın hazır çizimi: `apple`. `source` verilirse o görünür. */
  word?: WordName | undefined;
  /** Markanın şehir sahnesi. */
  scene?: SceneName | undefined;
  /** Kareyi anlatan cümle. */
  alt: string;
  /** Karenin altındaki cümle. */
  caption?: string | undefined;
}

/** Bir işin adımları. `order` verilirse çocuk sıraya koyar. */
export interface ProcessFramesProps extends CommonProps {
  /** Neyin adımları: "How a plant grows". */
  label: string;
  /** Kareler. Sıralama sorusunda karışık verilir. */
  frames: readonly ProcessFrame[];
  /** Doğru sıra. Verilirse kareler taşınır ve numara gösterilmez. Taşımanın butonu da vardır. */
  answer?: readonly string[] | undefined;
  /** Kare taşınınca yeni sırayla çalışır. */
  onOrder?: ((order: readonly string[]) => void) | undefined;
  /** `true` olunca sıra denetlenir. Yerinde olanlar yeşil olur, öbürleri taşınabilir kalır. */
  checked?: boolean | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: ProcessFramesSize | undefined;
}
