import type { Clock } from '@ds/core';
import type { Beat } from '../data.ts';
import { touched } from './stage.ts';

/** Yalnızca Android tarayıcıları titrer. Masaüstü Chrome işlevi tanır ama motoru yoktur, Safari'de işlev de yoktur. */
export const canVibrate = (): boolean => typeof navigator === 'object' && 'vibrate' in navigator && typeof matchMedia === 'function' && matchMedia('(any-pointer: coarse)').matches;

/** Motorun o an çaldığı desen. */
let playing: object | undefined;

/** Vuruşları tek desende verir: aralarını sayfa değil tarayıcı sayar. Yeni desen eskisinin yerine geçer. */
export function vibrate(beats: readonly Beat<number>[], clock: Clock): (() => void) | undefined {
  const [first] = beats;
  if (!first || !touched()) return undefined;
  const pattern = beats.flatMap(([at, length], index) => {
    const next = beats[index + 1];
    return next ? [length, next[0] - at - length] : [length];
  });
  const mine = {};
  const start = () => {
    playing = mine;
    navigator.vibrate(pattern);
  };
  // Desen sessizlikle başlayamaz: sıfır uzunlukta ilk vuruş bazı telefonlarda yine de hissedilir.
  const timer = first[0] > 0 ? clock.setTimeout(start, first[0]) : start();
  const [last, length] = beats.at(-1)!;
  const end = clock.now() + last + length;
  return () => {
    clock.clearTimeout(timer);
    // Araya yeni desen girdiyse ona dokunulmaz.
    if (playing === mine && clock.now() < end) navigator.vibrate(0);
  };
}
