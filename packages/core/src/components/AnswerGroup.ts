import type { AnswerFlow, AnswerFlowConfig } from '../logic/answer-flow.ts';
import type { AnswerOptionProps, AnswerOptionSize } from './AnswerOption.ts';
import type { CommonProps, ContentLanguage } from './shared.ts';

/** Şıkların kabı. Denemeleri ve sırayı yönetir: yeniden dinle, ipucu, cevap. */
export interface AnswerGroupProps extends CommonProps, AnswerFlowConfig {
  /** Sorunun cümlesi. Ekran okuyucu şıklardan önce okur. */
  label: string;
  /**
   * Sorunun dili. Ekran okuyucu doğru sesle okur. Şıkkın dili ayrıca verilebilir.
   * @default 'en'
   */
  lang?: ContentLanguage | undefined;
  /** İki ile dört şık. */
  options: readonly Pick<AnswerOptionProps, 'value' | 'label' | 'word' | 'source' | 'lang'>[];
  /** `useAnswerFlow()` sonucu. FeedbackBar da kullanılıyorsa ikisine aynısı verilir. */
  flow?: AnswerFlow | undefined;
  /** Şıkka basılınca değeriyle çalışır. */
  onChoose?: ((value: string) => void) | undefined;
  /** Soru bitince bir kez. */
  onResult?: ((attempts: number, correct: boolean) => void) | undefined;
  /** Görselli şıkta yan yana durur, dar kapta ikişer iner. */
  layout?: 'list' | 'grid' | undefined;
  /**
   * Boy. Aynı ad bütün bileşenlerde aynı basamaktır. `fill` telefonda sorudan ve alttaki çubuktan kalan yeri doldurur: yer
   * darsa çizimler küçülür, dört kart kaydırmadan görünür. Kabı esnek bir dikey dizidir (`Stack grow`).
   * @default 'lg'
   */
  size?: AnswerOptionSize | undefined;
}
