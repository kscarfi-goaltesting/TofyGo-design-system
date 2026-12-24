import { useCallback, useLayoutEffect, useReducer, useRef, useState } from 'react';

/** Kontrollü ya da kontrolsüz değer. `value` verilirse değer dışarıdan yönetilir. */
export interface ControllableOptions<T> {
  value?: T | undefined;
  defaultValue: T;
  onChange?: ((value: T) => void) | undefined;
}

/** Değeri ve değiştiren işlevi döner. Aynı değer yeniden verilirse `onChange` çağrılmaz. */
export function useControllableState<T>(options: ControllableOptions<T>): readonly [T, (next: T) => void] {
  const { value, defaultValue, onChange } = options;
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  // Ekran yenilenmeden iki değer art arda gelebilir: sürükleme, hızlı basış. Karşılaştırma son verilenle yapılır.
  const latest = useRef(current);
  // Dışarıdan yönetilen değer kabul edilmediyse yenilenen ekran eskisini geri koyar; aynı istek yeniden bildirilebilir.
  const [, refresh] = useReducer((count: number) => count + 1, 0);
  useLayoutEffect(() => {
    latest.current = current;
  });
  const set = useCallback(
    (next: T) => {
      if (Object.is(next, latest.current)) return;
      latest.current = next;
      if (controlled) refresh();
      else setInner(() => next);
      onChange?.(next);
    },
    [controlled, onChange],
  );
  return [current, set];
}
