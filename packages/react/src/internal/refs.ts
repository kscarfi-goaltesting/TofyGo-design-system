import { useCallback, type Ref, type RefCallback } from 'react';

/** Birden çok `ref`i tek öğeye bağlar. İşlev olan `ref` bir temizlik döndürürse öğe giderken o çalışır. */
export function useMergedRef<T>(...refs: (Ref<T> | undefined)[]): RefCallback<T> {
  // Dizi her çizimde yenidir; içindekiler değişmedikçe aynı işlev döner.
  return useCallback((node: T | null) => {
    const ends = refs.map((ref) => {
      if (typeof ref === 'function') return ref(node) ?? (() => ref(null));
      if (ref) ref.current = node;
      return () => ref && (ref.current = null);
    });
    return () => ends.forEach((end) => end());
    // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/use-memo -- bağımlılık listesi, verilen ref'lerin kendisidir
  }, refs);
}
