import { useEffect, useState } from 'react';
import { warnOnce } from './dev.ts';

/** Kazanım geri alınmaz: iki değerden büyüğü kalır. Geçersiz sayı yok sayılır. */
export function keepHighest(previous: number, next: number): number {
  return Number.isFinite(next) && !(next <= previous) ? next : previous;
}

/** `useHighest` ayarları. */
export interface HighestOptions {
  /** Değişince sayaç baştan başlar. Örnek: dersin kimliği. */
  resetKey?: string | number | undefined;
  /** Uyarıda görünen ad. */
  name?: string | undefined;
}

/** Yalnızca artan değer. Daha azı gelirse yüksek olan kalır, geliştirici uyarılır. */
export function useHighest(value: number, options: HighestOptions = {}): number {
  const { resetKey, name = 'İlerleme' } = options;
  const [state, setState] = useState({ highest: value, resetKey });
  let highest = state.highest;
  if (!Object.is(state.resetKey, resetKey)) {
    highest = value;
    setState({ highest, resetKey });
  } else if (keepHighest(highest, value) !== highest) {
    highest = value;
    setState({ highest, resetKey });
  }
  useEffect(() => {
    if (value < highest) {
      warnOnce(`highest:${name}:${highest}:${value}`, `${name} geri gitmez: ${highest} iken ${value} geldi, ${highest} gösteriliyor.`);
    }
  }, [value, highest, name]);
  return highest;
}
