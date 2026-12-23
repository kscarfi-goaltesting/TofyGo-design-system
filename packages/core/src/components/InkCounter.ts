import type { CommonProps } from './shared.ts';

export const inkCounterSizes = ['sm', 'md', 'lg'] as const;
export type InkCounterSize = (typeof inkCounterSizes)[number];

/** Toplanan mürekkep damlası. Yalnızca artar. */
export interface InkCounterProps extends CommonProps {
  value: number;
  size?: InkCounterSize | undefined;
}
