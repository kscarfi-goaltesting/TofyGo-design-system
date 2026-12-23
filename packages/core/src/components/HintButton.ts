import type { CommonProps } from './shared.ts';

export const hintButtonSizes = ['md', 'lg'] as const;
export type HintButtonSize = (typeof hintButtonSizes)[number];

/** İpucunu açar. Hak saymaz, bedeli yoktur. */
export interface HintButtonProps extends CommonProps {
  /** İpucu cümlesi. Cevabı söylemez. */
  hint: string;
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  size?: HintButtonSize | undefined;
  disabled?: boolean | undefined;
}
