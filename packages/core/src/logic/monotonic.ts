import { useEffect, useState } from 'react';
import { warnOnce } from './dev.ts';
import { clampNumber } from './number-input.ts';

/** `useHighest` ayarları. */
export interface HighestOptions {
  /** Değişince sayaç baştan başlar. Örnek: dersin kimliği. */
  resetKey?: string | number | undefined;
  /** Uyarıda görünen ad. */
  name?: string | undefined;
}

/** Yalnızca artan değer. Daha azı gelirse yüksek olan kalır, geliştirici uyarılır. Geçersiz sayı 0 sayılır: verisi geç gelen ekran da çizilir. */
export function useHighest(value: number, options: HighestOptions = {}): number {
  const { resetKey, name = 'İlerleme' } = options;
  const safe = clampNumber(value, { min: 0 });
  const [state, setState] = useState({ highest: safe, resetKey });
  let highest = state.highest;
  if (!Object.is(state.resetKey, resetKey) || safe > highest) {
    highest = safe;
    setState({ highest, resetKey });
  }
  useEffect(() => {
    if (safe < highest) {
      warnOnce(`highest:${name}:${highest}:${value}`, `${name} geri gitmez: ${highest} iken ${value} geldi, ${highest} gösteriliyor.`);
    }
  }, [value, safe, highest, name]);
  return highest;
}
