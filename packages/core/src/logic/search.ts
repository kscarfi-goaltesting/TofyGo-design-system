import { useRef } from 'react';
import { systemClock, type Clock } from './clock.ts';
import { toLower } from './locale.ts';
import { timing } from './timing.ts';

const marks = /[\u0300-\u036f]/g;

/**
 * Yazıyı arama için sadeleştirir: İ, I, ı ve i tek harf sayılır; ş, ç, ğ, ö ve ü aksansız olur.
 * Harf sayısı değişmez, bu yüzden bulunan yer asıl yazıda da aynıdır.
 */
export function foldText(text: string): string {
  let folded = '';
  for (const char of text.normalize('NFC')) {
    const lower = /[İIı]/.test(char) ? 'i' : char.toLowerCase();
    const bare = lower.normalize('NFD').replace(marks, '');
    folded += bare.length === char.length ? bare : lower;
  }
  return folded;
}

const wordsOf = (query: string) => foldText(query).split(/\s+/).filter(Boolean);

/** Yazı aramaya uyuyor mu? Aramadaki her kelime bir yerde geçmelidir. "is" yazan "iş"i de bulur. */
export function matchesSearch(text: string, query: string): boolean {
  const folded = foldText(text);
  return wordsOf(query).every((word) => folded.includes(word));
}

/** Eşleşmenin yakınlığı. Küçük olan önce gelir, uymayan `-1`. */
export function searchRank(text: string, query: string): number {
  if (!matchesSearch(text, query)) return -1;
  const [first = ''] = wordsOf(query);
  const folded = foldText(text);
  if (toLower(text, 'tr').startsWith(toLower(query.trim(), 'tr'))) return 0;
  if (folded.startsWith(first)) return 1;
  return folded.split(/[\s\-/]+/).some((word) => word.startsWith(first)) ? 2 : 3;
}

/** Listeyi arar: önce baştan tutanlar, sonra kelime başı, sonra içinde geçenler. Boş arama listeyi olduğu gibi verir. */
export function searchItems<T>(items: readonly T[], query: string, textOf: (item: T) => string): T[] {
  if (query.trim() === '') return [...items];
  return items
    .map((item, index) => ({ item, index, rank: searchRank(textOf(item), query) }))
    .filter((entry) => entry.rank >= 0)
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map((entry) => entry.item);
}

/** Aranan listede bir seferde çizilen satır. Kimse daha çoğunu okumaz; her biri her harfte yeniden kurulur ve yazmayı bekletirdi. */
const mostRows = 100;

/** Çizilecek satırlar. `more`: gerisi yazınca bulunur. */
export const firstRows = <T>(found: readonly T[]) => ({ rows: found.slice(0, mostRows), more: found.length > mostRows });

/** Aranan kelimenin yazıdaki yeri: başlangıç ve bitiş. Eşleşen bölümü kalın yazmak için kullanılır. */
export function searchRange(text: string, query: string): readonly [number, number] | null {
  const [first] = wordsOf(query);
  if (first === undefined) return null;
  const start = foldText(text).indexOf(first);
  return start < 0 ? null : [start, start + first.length];
}

/** Yazarak seçmenin durumu. */
export interface TypeaheadState {
  query: string;
  /** Son tuşun anı. */
  at: number;
}

/** Yeni harfi ekler. Uzun aradan sonra yazma baştan başlar. */
export function typeLetter(state: TypeaheadState, letter: string, at: number): TypeaheadState {
  const fresh = at - state.at > timing.typeahead;
  return { query: fresh ? letter : state.query + letter, at };
}

/**
 * Yazılan harflere uyan sıra; yoksa `-1`. Önce Türkçe harfle birebir, sonra aksansız aranır.
 * Aynı harfe yeniden basınca sıradaki eşleşmeye geçer.
 */
export function typeaheadTarget(labels: readonly string[], query: string, current: number, isDisabled: (index: number) => boolean = () => false): number {
  if (query.trim() === '') return -1;
  const letters = [...query];
  const repeated = letters.every((letter) => letter === letters[0]);
  const wanted = repeated ? (letters[0] as string) : query;
  const from = repeated ? current + 1 : Math.max(0, current);
  const order = labels.map((_, index) => (from + index) % labels.length).filter((index) => !isDisabled(index));
  const exact = order.find((index) => toLower(labels[index] ?? '', 'tr').startsWith(toLower(wanted, 'tr')));
  return exact ?? order.find((index) => foldText(labels[index] ?? '').startsWith(foldText(wanted))) ?? -1;
}

/** Listede yazarak seçme. Dönen işlev harfi alır, uyan sırayı verir. */
export function useTypeahead(options: { labels: readonly string[]; isDisabled?: ((index: number) => boolean) | undefined; clock?: Clock | undefined }) {
  const { labels, isDisabled, clock = systemClock } = options;
  const typed = useRef<TypeaheadState>({ query: '', at: Number.NEGATIVE_INFINITY });
  return (letter: string, current: number): number => {
    typed.current = typeLetter(typed.current, letter, clock.now());
    return typeaheadTarget(labels, typed.current.query, current, isDisabled);
  };
}
