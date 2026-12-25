import type { CommonProps, ContentLanguage } from './shared.ts';

export const speechBubbleSizes = ['md', 'lg'] as const;
export type SpeechBubbleSize = (typeof speechBubbleSizes)[number];

/** Karakterin sözü. Kuyruğu yoktur, karakterin 16 px yanında durur. */
export interface SpeechBubbleProps extends CommonProps {
  /** En fazla iki cümle, cümle başına sekiz kelime. */
  children: string;
  /** Karakterin durduğu taraf. Balon o yandan belirir. */
  side?: 'start' | 'end' | 'bottom' | undefined;
  /** Cümlenin dili. Ekran okuyucu doğru sesle okur. */
  lang?: ContentLanguage | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: SpeechBubbleSize | undefined;
}
