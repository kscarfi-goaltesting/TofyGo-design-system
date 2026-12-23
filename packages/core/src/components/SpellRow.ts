import type { SpellLetter } from '../logic/spell.ts';
import type { AudioSource, CommonProps } from './shared.ts';

/** Kelimeyi harf harf kur. Doğru harf yerinde kalır. */
export interface SpellRowProps extends CommonProps {
  /** Kurulacak kelime. */
  word: string;
  /** Tepsideki harfler: `dealLetters('cat')`. */
  letters: readonly SpellLetter[];
  /** Kelimenin sesi. */
  audio?: AudioSource | undefined;
  onCorrect?: ((attempts: number) => void) | undefined;
  onNotYet?: ((attempts: number) => void) | undefined;
  /** İleri sayan süre. Geri sayım yoktur. */
  showTime?: boolean | undefined;
}
