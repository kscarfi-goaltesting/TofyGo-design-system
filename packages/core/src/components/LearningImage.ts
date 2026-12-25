import type { SceneName, WordName } from '@ds/art';
import type { ImageRatio } from './Image.ts';
import type { CommonProps, ImageSource } from './shared.ts';

export const learningImageSizes = ['md', 'lg'] as const;
export type LearningImageSize = (typeof learningImageSizes)[number];

/** Sorunun görseli. Cümle görselin altında yazı olarak durur. Görselde karakter bulunmaz. */
export interface LearningImageProps extends CommonProps {
  /** Uygulamanın görseli. */
  source?: ImageSource | undefined;
  /** Markanın hazır çizimi: `apple`. `source` verilirse o görünür. */
  word?: WordName | undefined;
  /** Hazır şehir ya da yolculuk çizimi: `istanbul`, `night-train`. 16:9 yer ayrılır. */
  scene?: SceneName | undefined;
  /** Görselde ne olduğu. Cevabı söylemez. */
  alt: string;
  /** Görselin altındaki cümle. */
  caption?: string | undefined;
  /** Görselin oranı. Yeri baştan ayrılır. */
  ratio?: ImageRatio | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: LearningImageSize | undefined;
}
