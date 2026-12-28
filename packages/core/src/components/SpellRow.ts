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
  /** Kelime doğru yazılınca, son harf yerine değdiği an, deneme sayısıyla çalışır. */
  onCorrect?: ((attempts: number) => void) | undefined;
  /** Son harf yerine değip kelime henüz tutmayınca deneme sayısıyla çalışır. */
  onNotYet?: ((attempts: number) => void) | undefined;
  /** İleri sayan süre. Geri sayım yoktur. */
  showTime?: boolean | undefined;
}
