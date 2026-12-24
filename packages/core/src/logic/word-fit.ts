/** Kalın yazıda sıradan bir harfin ("b") eni, yazı boyunun katı. Ölçülen 0,6'dır; tarayıcılar arası yuvarlama için yüzde bir pay var. */
export const letterWidth = 0.61;

/** Başlık yazısında aynı ölçü. */
export const titleLetterWidth = 0.59;

/** Ekrandaki en küçük yazı (px). Kelime sığsın diye küçülen yazı da bundan küçük olmaz. */
export const smallestText = 15;

/** "l" ile "m" arasında üç kat fark vardır. Her öbeğin sayısı, iki yazı tipinde ölçülen en geniş harfidir; toplam gerçek enden küçük çıkmaz. */
const sizeOf = (letter: string) =>
  'ijlı.,!’\''.includes(letter) ? 0.54 : 'frtIİ1'.includes(letter) ? 0.74 : 'mwMW'.includes(letter) ? 1.49 : letter < ':' ? 1.1 : letter === letter.toLowerCase() ? 1 : 1.27;

/** Yazının en uzun kelimesi, sıradan harf sayısıyla. `letterWidth` ile çarpılınca kelimenin eni çıkar. */
export function longestWord(text: string): number {
  let longest = 1;
  let word = 0;
  for (const letter of text) {
    word = ' -'.includes(letter) ? 0 : word + sizeOf(letter);
    longest = Math.max(longest, word);
  }
  return longest;
}

/**
 * Öğretilen kelime ortadan bölünmez: kart en uzun kelimeye dar gelirse yazı o kadar küçülür. Sonuç yazı boyunun çarpanıdır.
 * Genişlik ölçülmeden 1 döner.
 */
export const wordScale = (text: string, width: number, fontSize: number, letter: number = letterWidth): number => (width > 0 ? Math.min(1, width / (longestWord(text) * letter * fontSize)) : 1);
