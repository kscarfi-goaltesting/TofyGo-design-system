import type { CommonProps } from './shared.ts';

/** Gün bitti ekranı. Kapatmak ödüldür; "bir tane daha" denmez. */
export interface DayDoneProps extends CommonProps {
  /** `day`: günün işi bitti. `break`: mola önerisi. */
  reason?: 'day' | 'break' | undefined;
  /** Verilmezse "That's all for today!" ya da "Time for a break." */
  title?: string | undefined;
  description?: string | undefined;
  /** Verilmezse "Bye, Tofy". */
  actionLabel?: string | undefined;
  onClose: () => void;
}
