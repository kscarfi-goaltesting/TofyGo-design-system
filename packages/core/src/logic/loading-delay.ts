import { useEffect, useState } from 'react';
import { systemClock, type Clock } from './clock.ts';
import { timing } from './timing.ts';

/** Beklemenin anı. `waiting`: henüz hiçbir şey görünmez. `long`: ne yapılabileceği de yazılır. */
export type LoadingPhase = 'idle' | 'waiting' | 'loading' | 'long';

/** Beklemenin süreleri. */
export interface LoadingDelayConfig {
  showAfter?: number | undefined;
  longAfter?: number | undefined;
}

/** Geçen süreye göre beklemenin anı. */
export function loadingPhase(elapsed: number, config: LoadingDelayConfig = {}): Exclude<LoadingPhase, 'idle'> {
  const { showAfter = timing.loadingShow, longAfter = timing.loadingLong } = config;
  if (elapsed < showAfter) return 'waiting';
  return elapsed < longAfter ? 'loading' : 'long';
}

/** Yükleme göstergesinin ne zaman görüneceğini söyler. İlk bir saniye boş kalır: kısa bekleme göz kırpmaz. */
export function useLoadingDelay(active: boolean, options: LoadingDelayConfig & { clock?: Clock | undefined } = {}): LoadingPhase {
  const { showAfter = timing.loadingShow, longAfter = timing.loadingLong, clock = systemClock } = options;
  const [state, setState] = useState<{ active: boolean; phase: LoadingPhase }>({ active: false, phase: 'idle' });
  if (state.active !== active) {
    setState({ active, phase: active ? loadingPhase(0, { showAfter, longAfter }) : 'idle' });
  }
  useEffect(() => {
    if (!active) return;
    const to = (phase: LoadingPhase) => () => setState((held) => (held.active && held.phase !== phase ? { active: true, phase } : held));
    // Hemen gösterilen beklemede ilk zamanlayıcıya gerek yok: ilk çizimde zaten `loading`.
    const show = showAfter > 0 ? clock.setTimeout(to('loading'), showAfter) : undefined;
    const long = clock.setTimeout(to('long'), longAfter);
    return () => {
      if (show !== undefined) clock.clearTimeout(show);
      clock.clearTimeout(long);
    };
  }, [active, showAfter, longAfter, clock]);
  return state.active === active ? state.phase : active ? 'waiting' : 'idle';
}
