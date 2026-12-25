import type { CommonProps } from './shared.ts';

/** Gün bitti ekranı. Kapatmak ödüldür; "bir tane daha" denmez. */
export interface DayDoneProps extends CommonProps {
  /** `day`: günün işi bitti. `break`: mola önerisi. */
  reason?: 'day' | 'break' | undefined;
  /** Verilmezse "That's all for today!" ya da "Time for a break." */
  title?: string | undefined;
  /** Başlığın altındaki cümle. */
  description?: string | undefined;
  /** Verilmezse "Bye, karakter". */
  actionLabel?: string | undefined;
  /** Çocuk kapatınca çalışır. */
  onClose: () => void;
}
