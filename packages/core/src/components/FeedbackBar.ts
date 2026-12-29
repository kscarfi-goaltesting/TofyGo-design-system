import type { AnswerFeedbackKind } from '../logic/answer-flow.ts';
import type { Messages } from '../messages/index.ts';
import type { CommonProps } from './shared.ts';

export const feedbackKinds = ['correct', 'not-yet', 'hint', 'revealed'] as const satisfies readonly AnswerFeedbackKind[];

/**
 * Çubuğun başlığı ve butonu. Sesi olmayan soruda "Listen" demez; ipucu çubukta yazıyorsa buton onu ikinci kez önermez.
 */
export function feedbackWords(
  messages: Messages['FeedbackBar'],
  { kind, title, message, actionLabel, hasAudio = true }: Pick<FeedbackBarProps, 'title' | 'message' | 'actionLabel' | 'hasAudio'> & { kind: AnswerFeedbackKind },
): { title: string; action: string } {
  const silent = kind === 'not-yet' && !hasAudio;
  return {
    title: title ?? messages[silent ? 'not-yet-silent' : kind],
    action: actionLabel ?? messages[silent || (kind === 'hint' && message) ? 'again-action' : (`${kind}-action` as const)],
  };
}

/** Cevaptan sonra alttan gelen çubuk. Sonuç duyurulur, odak butona geçer. */
export interface FeedbackBarProps extends CommonProps {
  /** Hangi sonuç. `null` ise çubuk kapalıdır. */
  kind: AnswerFeedbackKind | null;
  /** Verilmezse duruma göre gelir: "Yes!", "Not yet. Listen once more." */
  title?: string | undefined;
  /** İpucu ya da kısa açıklama. En fazla sekiz kelime. İpucu `HintButton` içinde açılacaksa verilmez. */
  message?: string | undefined;
  /** Butonun yazısı. Verilmezse duruma göre "Next", "Listen", "Show a hint" ya da "Try again". */
  actionLabel?: string | undefined;
  /**
   * Sorunun sesi var mı? `false` ise "Not yet. Look once more." yazar ve buton "Try again" olur.
   * @default true
   */
  hasAudio?: boolean | undefined;
  /** Buton ilk andan çalışır, hareketin bitmesi beklenmez. */
  onAction: () => void;
  /** Aynı sonuç arka arkaya gelirse değişir: `flow.attempts`. Çubuk ve ses baştan başlar. */
  playKey?: string | number | undefined;
  /**
   * Karakter görünmesin istenirse `false`.
   * @default true
   */
  character?: boolean | undefined;
  /**
   * Kapalıyken de yerini tutar. Şıklar ekranın ortasında duruyorsa ya da kalan yeri dolduruyorsa verilir: çubuk gelince yerlerinden oynamazlar.
   * @default false
   */
  keepSpace?: boolean | undefined;
}
