import type { CommonProps } from './shared.ts';

export const progressBarSizes = ['sm', 'md', 'lg'] as const;
export type ProgressBarSize = (typeof progressBarSizes)[number];

/** Süren bir işin ne kadarının bittiği. */
export interface ProgressBarProps extends CommonProps {
  /** Neyin ilerlediği: "Words this week". */
  label: string;
  /** Ad görünmez, ekran okuyucu yine söyler. Sayı çubuğun yanına geçer. */
  hideLabel?: boolean | undefined;
  /** `null` ise ne kadar süreceği bilinmiyor. */
  value: number | null;
  /** Hepsi kaç? Verilmezse 100. */
  max?: number | undefined;
  /** Yanındaki yazı. Verilmezse "6 / 10". Yüzde yalnızca `adult` ekranında yazılır. */
  valueLabel?: string | undefined;
  /** `danger`: iş durdu. Çubuk kaldığı yerde kırmızıya döner. Yalnızca yetişkin ekranında. */
  status?: 'default' | 'danger' | undefined;
  /** Çubuğun altındaki cümle: ne olduğu ve ne yapılacağı. */
  message?: string | undefined;
  /** Çubuğun kalınlığı: 8, 12 ya da 20 px. */
  size?: ProgressBarSize | undefined;
}
