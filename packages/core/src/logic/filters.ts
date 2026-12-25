import { useState } from 'react';

/** Süzgeçlerin seçimi: süzgecin kimliği ve seçilen değerler. Boş süzgeç yazılmaz. */
export type FilterValue = Readonly<Record<string, readonly string[]>>;

/** Bir süzgecin seçimini değiştirir. Boşalan süzgeç tablodan çıkar. */
export function withFilter(value: FilterValue, id: string, picked: readonly string[]): FilterValue {
  const { [id]: _old, ...others } = value;
  return picked.length > 0 ? { ...others, [id]: picked } : others;
}

/** Kaç süzgeç açık? */
export const activeFilters = (value: FilterValue): number => Object.values(value).filter((picked) => picked.length > 0).length;

/** Süzgecin üstünde yazan seçim: tek seçimde adı, çok seçimde ilki ve kalanın sayısı. */
export function filterWords(options: readonly { value: string; label: string }[], picked: readonly string[]): { first: string; more: number } | null {
  const chosen = options.filter((option) => picked.includes(option.value));
  return chosen[0] ? { first: chosen[0].label, more: chosen.length - 1 } : null;
}

/** Seçimden sonra değişen sonuç, bir kez. Uygulama onu başka bir nedenle değiştirince, örneğin yanındaki aramaya yazılırken susar. */
export function useAskedResult(result = ''): [said: string, ask: () => void] {
  const [held, setHeld] = useState({ result, asked: false, said: '' });
  // Sonuç beklenirken boş kalabilir: söz, gelen ilk sonucundur.
  if (held.result !== result) setHeld({ result, asked: held.asked && !result, said: held.asked ? result : '' });
  return [held.said, () => setHeld((last) => ({ ...last, asked: true }))];
}
