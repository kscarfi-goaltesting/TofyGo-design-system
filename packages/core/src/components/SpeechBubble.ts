import type { CommonProps, ContentLanguage } from './shared.ts';

export const speechBubbleSizes = ['md', 'lg'] as const;
export type SpeechBubbleSize = (typeof speechBubbleSizes)[number];

/** Tofy'nin sözü. Kuyruğu yoktur, Tofy'nin 16 px yanında durur. */
export interface SpeechBubbleProps extends CommonProps {
  /** En fazla iki cümle, cümle başına sekiz kelime. */
  children: string;
  /** Tofy'nin durduğu taraf. Balon o yandan belirir. */
  side?: 'start' | 'end' | 'bottom' | undefined;
  lang?: ContentLanguage | undefined;
  size?: SpeechBubbleSize | undefined;
}
