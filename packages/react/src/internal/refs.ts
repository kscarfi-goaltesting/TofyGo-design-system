import { useCallback, type Ref } from 'react';

/** Birden çok `ref`i tek öğeye bağlar. */
export function useMergedRef<T>(...refs: (Ref<T> | undefined)[]): (node: T | null) => void {
  // Dizi her çizimde yenidir; içindekiler değişmedikçe aynı işlev döner.
  return useCallback((node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/use-memo -- bağımlılık listesi, verilen ref'lerin kendisidir
  }, refs);
}
