import type { CommonProps } from './shared.ts';

export const spinnerSizes = ['sm', 'md', 'lg'] as const;
export type SpinnerSize = (typeof spinnerSizes)[number];

/** Bekleme göstergesi: dört parmak sırayla dolar. */
export interface SpinnerProps extends CommonProps {
  /** Ne beklendiği. Verilmezse "Loading" okunur. Yanında aynı yazı duruyorsa boş dizgi verilir, gösterge süs olur. */
  label?: string | undefined;
  /** 24, 48 ya da 96 px. */
  size?: SpinnerSize | undefined;
  /** İlk saniye görünmez: kısa beklemede ekran titremez. Hemen göstermek için `false`. */
  delayed?: boolean | undefined;
}
