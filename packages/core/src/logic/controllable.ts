import { useCallback, useState } from 'react';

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
  const set = useCallback(
    (next: T) => {
      if (Object.is(next, current)) return;
      if (!controlled) setInner(() => next);
      onChange?.(next);
    },
    [controlled, current, onChange],
  );
  return [current, set];
}
