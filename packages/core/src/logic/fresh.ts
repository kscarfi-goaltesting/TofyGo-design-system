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
