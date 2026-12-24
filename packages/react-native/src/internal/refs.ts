import { useCallback, type Ref } from 'react';

function assign<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (typeof ref === 'function') ref(value);
  else if (ref) ref.current = value;
}

/** Bileşenin kendi `ref`'i ile uygulamanın ve sarmalayanın verdiğini birleştirir. */
export function useMergedRef<T>(first: Ref<T> | undefined, second: Ref<T> | undefined, third?: Ref<T>): Ref<T> {
  return useCallback(
    (value: T | null) => {
      assign(first, value);
      assign(second, value);
      assign(third, value);
    },
    [first, second, third],
  );
}
