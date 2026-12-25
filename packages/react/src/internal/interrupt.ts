import { useEffect, useEffectEvent } from 'react';

/** Sayfanın olaylarını, öğeler görmeden önce dinler. Dönen işlev dinlemeyi bitirir. */
export function listenAll<Name extends keyof WindowEventMap>(names: readonly Name[], listener: (event: WindowEventMap[Name]) => void): () => void {
  const life = new AbortController();
  for (const name of names) window.addEventListener(name, listener, { capture: true, signal: life.signal });
  return () => life.abort();
}

/** Hareket sürerken ekrana dokunulursa ya da tuşa basılırsa haber verir. Dokunuş hareketi son durumuna getirir. */
export function useInterrupt(active: boolean, onInterrupt: (event: PointerEvent | KeyboardEvent) => void): void {
  const interrupt = useEffectEvent(onInterrupt);
  useEffect(() => (active ? listenAll(['pointerdown', 'keydown'], (event) => interrupt(event)) : undefined), [active]);
}
