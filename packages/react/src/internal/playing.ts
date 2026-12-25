import { useEffect, useState } from 'react';
import { useInterrupt } from './interrupt.ts';

/**
 * Bir kez oynayan uzun hareket. `key` yeni bir değer alınca başlar; süresi dolunca, `end` çağrılınca ya da ekrana
 * dokununca biter. Aynı `key` bir daha oynamaz.
 */
export function usePlaying(key: string | number | null, duration?: number): { playing: boolean; end: () => void } {
  const [ended, setEnded] = useState<string | number | null>(null);
  const playing = key !== null && ended !== key;
  const end = () => setEnded(key);
  useEffect(() => {
    if (!playing || duration === undefined) return;
    const timer = setTimeout(() => setEnded(key), duration);
    return () => clearTimeout(timer);
  }, [playing, key, duration]);
  useInterrupt(playing, end);
  return { playing, end };
}
