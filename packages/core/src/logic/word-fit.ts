import { letterShape } from '@ds/brand';
import { letterGroupOf } from '@ds/brand/letters';

/** Kalın yazıda sıradan bir harfin eni, yazı boyunun katı. Derleme markanın fontunda ölçer. */
export const letterWidth = letterShape.strong;

/** Başlık yazısında aynı ölçü. */
export const titleLetterWidth = letterShape.title;

/** Ekrandaki en küçük yazı (px). Kelime sığsın diye küçülen yazı da bundan küçük olmaz. */
export const smallestText = 15;

/** Yazının en uzun kelimesi, sıradan harf sayısıyla ("l" ile "m" arasında üç kat fark vardır). `letterWidth` ile çarpılınca kelimenin eni çıkar. */
export function longestWord(text: string): number {
  let longest = 1;
  let word = 0;
  for (const letter of text) {
    word = ' -'.includes(letter) ? 0 : word + letterShape[letterGroupOf(letter)];
    longest = Math.max(longest, word);
  }
  return longest;
}

/**
 * Öğretilen kelime ortadan bölünmez: kart en uzun kelimeye dar gelirse yazı o kadar küçülür. Sonuç yazı boyunun çarpanıdır.
 * Genişlik ölçülmeden 1 döner.
 */
export const wordScale = (text: string, width: number, fontSize: number, letter: number = letterWidth): number => (width > 0 ? Math.min(1, width / (longestWord(text) * letter * fontSize)) : 1);
