import type { WordName } from '@ds/art';
import type { AnswerFlowOptionStatus } from '../logic/answer-flow.ts';
import type { CommonProps, ContentLanguage, ImageSource } from './shared.ts';

export const answerOptionSizes = ['lg', 'xl', 'fill'] as const;
export type AnswerOptionSize = (typeof answerOptionSizes)[number];
export const answerOptionStatuses = ['idle', 'selected', 'correct', 'not-yet', 'revealed', 'disabled'] as const satisfies readonly AnswerFlowOptionStatus[];

/** Sorunun bir şıkkı. Dokunuş, Boşluk ve Enter cevaptır; ok tuşu yalnızca gezdirir. */
export interface AnswerOptionProps extends CommonProps {
  /** Şıkkın kimliği. */
  value: string;
  /** Şıkkın yazısı. Görselli şıkta da yazılır. */
  label: string;
  /** Durum kenar, ikon ve kelimeyle birlikte görünür. `revealed`: cevap sakince gösterildi. */
  status?: AnswerFlowOptionStatus | undefined;
  /** Şıkka basılınca değeriyle çalışır. */
  onChoose?: ((value: string) => void) | undefined;
  /** Markanın hazır çizimi: `apple`. `source` verilirse o görünür. */
  word?: WordName | undefined;
  /** Uygulamanın görseli. */
  source?: ImageSource | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. `fill` boyunu kabından alır: çizim karta kalan yer kadardır, en az 48 px. */
  size?: AnswerOptionSize | undefined;
  /** `grid` içinde çizim üstte, yazı altta durur. `AnswerGroup` kendisi verir. */
  layout?: 'list' | 'grid' | undefined;
  /** Şıkkın dili. Verilmezse `en`: öğretilen dil. */
  lang?: ContentLanguage | undefined;
}
