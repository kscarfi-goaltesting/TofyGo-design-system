import type { TextTone } from './Text.ts';
import type { CommonProps } from './shared.ts';

export const timestampFormats = ['relative', 'day', 'time', 'full'] as const;
export type TimestampFormat = (typeof timestampFormats)[number];
export const timestampSizes = ['body', 'label', 'helper'] as const;
export type TimestampSize = (typeof timestampSizes)[number];

/** Bir anın yazılışı: "12 minutes ago", "Yesterday, 17:40". Kendisi tazelenir. Tam tarihi ekran okuyucuya ve üzerine gelene verir. @adult */
export interface TimestampProps extends CommonProps {
  /** An: `Date`, milisaniye ya da saat dilimi yazılı ISO metni. */
  value: Date | number | string;
  /** `relative` yakını sözle, uzağı tarihle yazar. `day` günü, `time` saati, `full` ikisini birden. */
  format?: TimestampFormat | undefined;
  /**
   * Tek başına duruyorsa yazının boyu.
   * @default içinde durduğu cümlenin boyu
   */
  size?: TimestampSize | undefined;
  /** Cümlenin ortasında küçük harfle başlar: "Last lesson yesterday, 17:40". */
  lowercase?: boolean | undefined;
  /** Yazının rengi. */
  tone?: TextTone | undefined;
}
