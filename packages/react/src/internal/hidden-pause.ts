import { useEffect } from 'react';
import type { Countdown } from '@ds/core';

/** Sekme arkadayken haber görülmez, süresi de işlemez. */
export function useHiddenPause({ pause, resume }: Pick<Countdown, 'pause' | 'resume'>): void {
  useEffect(() => {
    const look = () => (document.hidden ? pause('hidden') : resume('hidden'));
    look();
    document.addEventListener('visibilitychange', look);
    return () => document.removeEventListener('visibilitychange', look);
  }, [pause, resume]);
}
