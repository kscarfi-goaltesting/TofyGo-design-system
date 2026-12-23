import { useEffect, useState } from 'react';
import { systemClock, type Clock } from './clock.ts';
import { useHighest } from './monotonic.ts';
import { timing } from './timing.ts';

/** Duyurulacak artış. */
export interface InkGain {
  gained: number;
  total: number;
}

/** Son duyurudan bu yana artış. Artmadıysa `null`. */
export function inkGain(announced: number, value: number): InkGain | null {
  return value > announced ? { gained: value - announced, total: value } : null;
}

/** Yalnızca artan sayaç. Art arda gelen artışlar tek seferde duyurulur; ilk değer duyurulmaz. */
export function useInkCounter(options: { value: number; resetKey?: string | number | undefined; clock?: Clock | undefined }) {
  const { value: given, resetKey, clock = systemClock } = options;
  const value = useHighest(given, { resetKey, name: 'InkCounter' });
  const [held, setHeld] = useState<{ resetKey: typeof resetKey; announced: number; news: InkGain | null }>({ resetKey, announced: value, news: null });
  if (!Object.is(held.resetKey, resetKey)) setHeld({ resetKey, announced: value, news: null });
  const gain = inkGain(held.announced, value);
  const pending = gain !== null;
  useEffect(() => {
    if (!pending) return;
    const timer = clock.setTimeout(
      () => setHeld((last) => ({ ...last, announced: value, news: inkGain(last.announced, value) ?? last.news })),
      timing.inkBatch,
    );
    return () => clock.clearTimeout(timer);
  }, [pending, value, clock]);
  return { value, isIncreasing: pending, gain, news: held.news };
}
