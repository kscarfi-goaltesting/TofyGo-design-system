import { useEffect, useState } from 'react';
import type { CelebrationMotion } from './celebration.ts';

/** Kutlamanın anları, milisaniye. */
export interface CelebrationMoments {
  /** Şehirde karakterin zıplaması, görevde yıldızların basılması. */
  first: number;
  title: number;
  ink: number;
}

/** Yıldızların arası ve damganın kâğıda değmesi: `delay.segment` ve `motion.stamp-press` ile aynı süreler. */
const segment = 110;
const press = 80;
/** Damga iner, basar, mürekkep halkası açılır. Karakter halka sönerken zıplar. */
const landed = 600;

/**
 * Anlar karakterin vuruşundan sayılır: amblem değer değmez yıldızlar başlar, başlık son yıldızla birlikte basılır.
 * `cue`: hareketin vuruş anı, `characterMotions[motion].cues[0]`.
 */
export function celebrationMoments(motion: CelebrationMotion, cue: number, stars: number): CelebrationMoments {
  const first = motion === 'jump' ? landed : cue + press;
  const title = motion === 'jump' ? landed + cue : first + segment * Math.max(1, stars);
  return { first, title, ink: title + 2 * segment };
}

/** Kaçıncı andayız: 0 açılış, 3 son kare. Hareket biterse ya da atlanırsa hemen son kare. */
export function useCelebrationMoments({ first, title, ink }: CelebrationMoments, playing: boolean): { reached: number; shown: number } {
  const [reached, setReached] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const timers = [first, title, ink].map((at, index) => setTimeout(() => setReached(index + 1), at));
    return () => timers.forEach(clearTimeout);
  }, [playing, first, title, ink]);
  return { reached, shown: playing ? reached : 3 };
}
