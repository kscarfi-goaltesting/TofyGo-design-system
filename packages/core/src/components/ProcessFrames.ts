import type { SceneName, WordName } from '@tofygo/art';
import type { CommonProps, ImageSource } from './shared.ts';

export const processFramesSizes = ['md', 'lg'] as const;
export type ProcessFramesSize = (typeof processFramesSizes)[number];

export interface ProcessFrame {
  id: string;
  source?: ImageSource | undefined;
  word?: WordName | undefined;
  scene?: SceneName | undefined;
  alt: string;
  /** Karenin altındaki cümle. */
  caption?: string | undefined;
}

/** Bir işin adımları. `order` verilirse çocuk sıraya koyar. */
export interface ProcessFramesProps extends CommonProps {
  /** Neyin adımları: "How a plant grows". */
  label: string;
  frames: readonly ProcessFrame[];
  /** Doğru sıra. Verilirse kareler taşınır ve numara gösterilmez. Taşımanın butonu da vardır. */
  answer?: readonly string[] | undefined;
  onOrder?: ((order: readonly string[]) => void) | undefined;
  /** `true` olunca sıra denetlenir. Yerinde olanlar yeşil olur, öbürleri taşınabilir kalır. */
  checked?: boolean | undefined;
  size?: ProcessFramesSize | undefined;
}
