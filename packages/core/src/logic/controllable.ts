import { useCallback, useLayoutEffect, useReducer, useRef, useState } from 'react';
import { warnOnce } from './dev.ts';

/** Kontrollü ya da kontrolsüz değer. `value` verilirse değer dışarıdan yönetilir. */
export interface ControllableOptions<T> {
  value?: T | undefined;
  defaultValue: T;
  onChange?: ((value: T) => void) | undefined;
}

/**
 * Değeri, değiştiren işlevi ve ilk değere döndüren işlevi döner. Aynı değer yeniden verilirse `onChange` çağrılmaz.
 * İlk değer, bileşen ekrana geldiğinde gösterdiği değerdir: form sıfırlanınca alan ona döner.
 */
export function useControllableState<T>(options: ControllableOptions<T>): readonly [T, (next: T) => void, () => void] {
  const { value, defaultValue, onChange } = options;
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const [first] = useState(() => ({ value: current, controlled }));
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
      warnOnce(
        controlled && !onChange && `controlled:frozen:${String(latest.current)}`,
        `Değer dışarıdan veriliyor ama değişimi dinleyen yok: "${String(latest.current)}" değişmez. Değişecekse onChange (open için onOpenChange), yalnızca başlangıçsa defaultValue (defaultOpen) ver.`,
      );
      latest.current = next;
      if (controlled) refresh();
      else setInner(() => next);
      onChange?.(next);
    },
    [controlled, onChange],
  );
  warnOnce(
    first.controlled !== controlled && `controlled:switch:${String(first.value)}`,
    `Alan ${controlled ? 'kendi değerini tutarken dışarıdan değer geldi' : 'dışarıdan yönetilirken değeri undefined oldu'}: ilk değeri "${String(first.value)}". Boş değer için undefined yerine '' ya da null ver.`,
  );
  // Değeri sabit duran salt okunur alan sıfırlanırken uyarı yazmaz.
  return [current, set, () => (!controlled || onChange) && set(first.value)];
}
