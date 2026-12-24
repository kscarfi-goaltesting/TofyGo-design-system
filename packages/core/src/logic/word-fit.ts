/** Kalın yazıda bir harfin eni, yazı boyunun katı. Beş harften uzun gerçek kelimelerin en genişinden ("woman") ölçüldü. */
export const letterWidth = 0.66;

/** Yazının en uzun kelimesi kaç harf. */
export const longestWord = (text: string): number => Math.max(1, ...text.split(/[\s-]+/).map((part) => [...part].length));

/**
 * Öğretilen kelime ortadan bölünmez: kart en uzun kelimeye dar gelirse yazı o kadar küçülür. Sonuç yazı boyunun çarpanıdır.
 * Genişlik ölçülmeden 1 döner.
 */
export const wordScale = (text: string, width: number, fontSize: number): number => (width > 0 ? Math.min(1, width / (longestWord(text) * letterWidth * fontSize)) : 1);
