import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { useMoment } from './effects.ts';
import { timing } from './timing.ts';

/** `playing` parçalar iniyor, `waiting` son karede uygulama bekleniyor, `ended` bitti. */
export type OpeningPhase = 'playing' | 'waiting' | 'ended';

/** Harflerin inmeye başladığı anlar, milisaniye. Sonuncusu sesin son notasında yerine değer. Amblemsiz markada ilk harf amblemin yerine vurur. */
export function letterDelays(count: number, hasEmblem: boolean): number[] {
  const first = hasEmblem ? timing.launchWord : timing.launchPress;
  const step = count > 1 ? (timing.launchEnd - first) / (count - 1) : 0;
  return Array.from({ length: count }, (_, index) => Math.round(first + index * step) - timing.launchLetter);
}

export interface Opening {
  phase: OpeningPhase;
  /** Son kareye geçer. Uygulama hazırsa açılış biter. */
  skip: () => void;
}

export function useOpening({ ready = true, reduced, onFinish }: { ready?: boolean | undefined; reduced: boolean; onFinish: () => void }): Opening {
  const moment = useMoment();
  const [played, setPlayed] = useState(false);
  const finished = useRef(false);
  const done = played || reduced;
  const start = useEffectEvent(() => {
    moment('app-open');
  });
  useEffect(() => {
    start();
    const timer = setTimeout(() => setPlayed(true), timing.launch);
    return () => clearTimeout(timer);
  }, []);
  const finish = useEffectEvent(onFinish);
  useEffect(() => {
    if (!done || !ready || finished.current) return;
    finished.current = true;
    finish();
  }, [done, ready]);
  return { phase: !done ? 'playing' : ready ? 'ended' : 'waiting', skip: () => setPlayed(true) };
}
