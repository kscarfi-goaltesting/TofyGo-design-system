import type { SceneName, WordName } from '@tofygo/art';
import type { ImageRatio } from './Image.ts';
import type { CommonProps, ImageSource } from './shared.ts';

export const learningImageSizes = ['md', 'lg'] as const;
export type LearningImageSize = (typeof learningImageSizes)[number];

/** Sorunun görseli. Cümle görselin altında yazı olarak durur. Görselde Tofy bulunmaz. */
export interface LearningImageProps extends CommonProps {
  /** Uygulamanın görseli. */
  source?: ImageSource | undefined;
  /** TofyGo'nun kelime çizimi. */
  word?: WordName | undefined;
  /** TofyGo'nun sahne çizimi. */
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
