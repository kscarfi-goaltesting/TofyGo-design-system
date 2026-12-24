import type { CommonProps } from './shared.ts';

export const inkCounterSizes = ['sm', 'md', 'lg'] as const;
export type InkCounterSize = (typeof inkCounterSizes)[number];

/** Toplanan mürekkep damlası. Yalnızca artar. */
export interface InkCounterProps extends CommonProps {
  /** Toplam damla. Yalnızca artar. */
  value: number;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: InkCounterSize | undefined;
}
