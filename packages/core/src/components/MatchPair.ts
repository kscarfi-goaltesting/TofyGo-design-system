import type { WordName } from '@ds/art';
import type { MatchItem } from '../logic/match-pairs.ts';
import type { CommonProps, ImageSource } from './shared.ts';

export interface MatchPairItem extends MatchItem {
  /** Yazı. Çizimli parçada da ekran okuyucu bunu söyler. */
  text: string;
  /** Markanın hazır çizimi: `apple`. `source` verilirse o görünür. */
  word?: WordName | undefined;
  /** Kendi görseliniz. */
  source?: ImageSource | undefined;
}

/** Soldakini sağdakiyle eşle. Dokun ve dokun; sürüklemek gerekmez. */
export interface MatchPairProps extends CommonProps {
  /** Oyunun adı: "Match the words". */
  label: string;
  /** Üç ile altı parça. */
  left: readonly MatchPairItem[];
  /** Sağ sütundaki parçalar. Sırası soldakinden farklı verilir. */
  right: readonly MatchPairItem[];
  /** Bir çift tutunca kimliğiyle çalışır. */
  onMatch?: ((pairId: string) => void) | undefined;
  /** Bütün çiftler bitince deneme sayısıyla çalışır. */
  onDone?: ((attempts: number) => void) | undefined;
}
