/** Türkçe ve İngilizce aynı biçime iner: `Çocuk`, `ÇOCUK` ve `cocuk` birdir. `ListenIcon` iki kelimedir. */
const fold = (text: string): string => text.normalize('NFD').replace(/\p{M}/gu, '');
/** Harfiyle yazılmış kelimeler. `ı` ile `i` ayrılmaz: `Icon` Türkçe küçülünce `ıcon` olur. */
const spelled = (text: string): string[] =>
  text
    .replace(/(?<=[a-z\d])(?=[A-Z])/g, ' ')
    .toLocaleLowerCase('tr')
    .replaceAll('ı', 'i')
    .normalize('NFC')
    .split(/[^\p{L}\d]+/u)
    .filter((word) => word.length > 1 || /\d/.test(word));

/** Aramada anlam taşımayan kelimeler. */
const empty = new Set(['the', 'an', 'to', 'of', 'in', 'on', 'or', 'and', 'for', 'with', 'is', 'it', 'that', 'how', 've', 'bir', 'ile', 'icin', 'bu']);

const near = (written: string, wanted: string): number => {
  const [word, asked] = [fold(written), fold(wanted)];
  // Türkçe harfle sorulan söz Türkçe harfiyle aranır: `şık`, `sık` değildir. `sik` yazan ikisini de bulur.
  if (asked !== wanted && fold(written.slice(0, wanted.length)) === asked && !written.startsWith(wanted)) return 0;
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
  /** Aranan çoğunlukla bir bileşendir: aynı kelimeyi taşıyan token'lar onu listeden itmesin. */
  first?: boolean;
}

/** İsteğe en yakın kayıtlar. Kelimelerin çoğunu karşılayan öne gelir. */
export function find<T>(entries: Entry<T>[], query: string, limit: number): T[] {
  const asked = [...new Set(spelled(query))].filter((word) => !empty.has(fold(word)));
  const joined = (text: string) => fold(spelled(text).join(''));
  const whole = joined(query);
  const scored = entries.map(({ item, name, words, text = '', first = false }) => {
    const fields: [string[], number][] = [[spelled(name), 4], [spelled(words), 2], [spelled(text), 1]];
    const scores = asked.map((word) => Math.max(...fields.map(([list, weight]) => weight * Math.max(0, ...list.map((each) => near(each, word))))));
    const matched = scores.filter((score) => score > 0).length;
    const score = scores.reduce((sum, each) => sum + each, 0) * (matched / Math.max(asked.length, 1)) * (first ? 2 : 1);
    return { item, score: score + (joined(name) === whole ? 100 : 0) };
  });
  return scored
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
}
