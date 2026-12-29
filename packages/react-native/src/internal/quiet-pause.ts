import { useEffect } from 'react';
import { AppState } from 'react-native';
import type { Countdown } from '@ds/core';
import { useScreenReader } from './screen-reader.ts';

/** Uygulama arkadayken haber görülmez; ekran okuyucuyla habere ulaşmak zaman alır. İkisinde de süre işlemez. */
export function useQuietPause({ pause, resume }: Pick<Countdown, 'pause' | 'resume'>): void {
  const reader = useScreenReader();
  useEffect(() => {
    if (!reader) return;
    pause('focus');
    return () => resume('focus');
  }, [reader, pause, resume]);
  useEffect(() => {
    const look = AppState.addEventListener('change', (state) => (state === 'active' ? resume('hidden') : pause('hidden')));
    return () => look.remove();
  }, [pause, resume]);
}
