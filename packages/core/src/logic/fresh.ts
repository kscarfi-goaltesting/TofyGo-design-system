import { useState } from 'react';

/**
 * İçeriği yerinde değişen parça: `[key, fresh]`. `key` değer değişince yenilenir, `fresh` gelişini oynatır.
 * Ekranla birlikte gelen değer oynamaz.
 */
export function useFresh(value: unknown) {
  const [seen, setSeen] = useState({ value, times: 0 });
  if (seen.value !== value) setSeen({ value, times: seen.times + 1 });
  return [seen.times, seen.times > 0 || undefined] as const;
}

/**
 * Kapanan parça son göründüğü hâliyle gider. Uygulama kapatırken seçimi ya da taslağı temizlese bile
 * başlık ve içerik gözün önünde değişmez. `shown` ekranda duran hâldir: açıkken verilen, kapanırken son verilen.
 */
export function useLastShown<T>(open: boolean, shown: T): T {
  const [last, setLast] = useState(shown);
  if (open && !Object.is(last, shown)) setLast(() => shown);
  return open ? shown : last;
}
