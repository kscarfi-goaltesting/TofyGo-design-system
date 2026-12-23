import type { CommonProps } from './shared.ts';

export const progressBarSizes = ['sm', 'md', 'lg'] as const;
export type ProgressBarSize = (typeof progressBarSizes)[number];

/** Süren bir işin ne kadarının bittiği. */
export interface ProgressBarProps extends CommonProps {
  /** Neyin ilerlediği: "Words this week". */
  label: string;
  hideLabel?: boolean | undefined;
  /** `null` ise ne kadar süreceği bilinmiyor. */
  value: number | null;
  max?: number | undefined;
  /** Yanındaki yazı. Verilmezse "6 / 10". Yüzde yalnızca `adult` ekranında yazılır. */
  valueLabel?: string | undefined;
  size?: ProgressBarSize | undefined;
}
