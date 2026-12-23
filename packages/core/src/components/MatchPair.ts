import type { WordName } from '@tofygo/art';
import type { MatchItem } from '../logic/match-pairs.ts';
import type { CommonProps, ImageSource } from './shared.ts';

export interface MatchPairItem extends MatchItem {
  /** Yazı. Çizimli parçada da ekran okuyucu bunu söyler. */
  text: string;
  word?: WordName | undefined;
  source?: ImageSource | undefined;
}

/** Soldakini sağdakiyle eşle. Dokun ve dokun; sürüklemek gerekmez. */
export interface MatchPairProps extends CommonProps {
  /** Oyunun adı: "Match the words". */
  label: string;
  /** Üç ile altı parça. */
  left: readonly MatchPairItem[];
  right: readonly MatchPairItem[];
  onMatch?: ((pairId: string) => void) | undefined;
  onDone?: ((attempts: number) => void) | undefined;
}
