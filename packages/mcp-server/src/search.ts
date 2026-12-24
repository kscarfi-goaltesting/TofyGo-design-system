/** Türkçe ve İngilizce aynı biçime iner: `Çocuk`, `ÇOCUK` ve `cocuk` birdir. `ListenIcon` iki kelimedir. */
const wordsOf = (text: string): string[] =>
  text
    .replace(/(?<=[a-z\d])(?=[A-Z])/g, ' ')
    .toLowerCase()
    .replaceAll('ı', 'i')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .split(/[^a-z\d]+/)
    .filter((word) => word.length > 1 || /\d/.test(word));

/** Aramada anlam taşımayan kelimeler. */
const empty = new Set(['the', 'an', 'to', 'of', 'in', 'on', 'or', 'and', 'for', 'with', 'is', 'it', 'that', 'how', 've', 'bir', 'ile', 'icin', 'bu']);

const near = (word: string, asked: string): number => {
  if (word === asked) return 4;
  if (asked.length < 3) return 0;
  if (word.startsWith(asked)) return 2;
  // `buttons` → `button`
  return word.length > 3 && asked.startsWith(word) ? 2 : 0;
};

export interface Entry<T> {
  item: T;
  /** Ad: burada bulunan kelime en değerlidir. */
  name: string;
  /** Arama kelimeleri ve kısa açıklama. */
  words: string;
  /** Uzun açıklama. */
  text?: string;
}

/** İsteğe en yakın kayıtlar. Kelimelerin çoğunu karşılayan öne gelir. */
export function find<T>(entries: Entry<T>[], query: string, limit: number): T[] {
  const asked = [...new Set(wordsOf(query))].filter((word) => !empty.has(word));
  const whole = wordsOf(query).join('');
  const scored = entries.map(({ item, name, words, text = '' }) => {
    const fields: [string[], number][] = [[wordsOf(name), 4], [wordsOf(words), 2], [wordsOf(text), 1]];
    const scores = asked.map((word) => Math.max(...fields.map(([list, weight]) => weight * Math.max(0, ...list.map((each) => near(each, word))))));
    const matched = scores.filter((score) => score > 0).length;
    const score = scores.reduce((sum, each) => sum + each, 0) * (matched / Math.max(asked.length, 1));
    return { item, score: score + (wordsOf(name).join('') === whole ? 100 : 0) };
  });
  return scored
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
}
