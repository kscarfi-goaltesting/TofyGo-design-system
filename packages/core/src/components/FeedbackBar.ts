import type { AnswerFeedbackKind } from '../logic/answer-flow.ts';
import type { CommonProps } from './shared.ts';

export const feedbackKinds = ['correct', 'not-yet', 'hint', 'revealed'] as const satisfies readonly AnswerFeedbackKind[];

/** Cevaptan sonra alttan gelen çubuk. Sonuç duyurulur, odak butona geçer. */
export interface FeedbackBarProps extends CommonProps {
  /** Hangi sonuç. `null` ise çubuk kapalıdır. */
  kind: AnswerFeedbackKind | null;
  /** Verilmezse duruma göre gelir: "Yes!", "Not yet. Listen once more." */
  title?: string | undefined;
  /** İpucu ya da kısa açıklama. En fazla sekiz kelime. */
  message?: string | undefined;
  /** Butonun yazısı. Verilmezse duruma göre "Continue" ya da "Listen". */
  actionLabel?: string | undefined;
  /** Buton ilk andan çalışır, hareketin bitmesi beklenmez. */
  onAction: () => void;
  /** Tofy görünmesin istenirse `false`. */
  tofy?: boolean | undefined;
}
