import type { WordName } from '@tofygo/art';
import type { IconData } from '@tofygo/icons';
import type { CommonProps } from './shared.ts';

export const gameCardSizes = ['md', 'lg'] as const;
export type GameCardSize = (typeof gameCardSizes)[number];

/** Oyun seçme kartı. Rengi yalnızca süstür. */
export interface GameCardProps extends CommonProps {
  /** Oyunun adı: "Flashcards". */
  title: string;
  /** Kısa açıklama, en fazla sekiz kelime. */
  description?: string | undefined;
  /** Oyunun ikonu: `MemoryGameIcon`. */
  icon?: IconData | undefined;
  /** İkonun yerine duran kelime çizimi. */
  word?: WordName | undefined;
  /** Sırayla dönen dört süs rengi. */
  color?: 1 | 2 | 3 | 4 | undefined;
  /** Bugün oynandı. Yanında onay işareti ve "Done" yazar. */
  done?: boolean | undefined;
  /** Karta basılınca çalışır. */
  onPress?: (() => void) | undefined;
  /** Yalnızca web: kart bağlantı olur. */
  href?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: GameCardSize | undefined;
}
