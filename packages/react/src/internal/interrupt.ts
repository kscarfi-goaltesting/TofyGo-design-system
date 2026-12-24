import { useEffect, useEffectEvent } from 'react';

/** Hareket sürerken ekrana dokunulursa ya da tuşa basılırsa haber verir. Dokunuş hareketi son durumuna getirir. */
export function useInterrupt(active: boolean, onInterrupt: () => void): void {
  const interrupt = useEffectEvent(onInterrupt);
  useEffect(() => {
    if (!active) return;
    const stop = () => interrupt();
    window.addEventListener('pointerdown', stop, true);
    window.addEventListener('keydown', stop, true);
    return () => {
      window.removeEventListener('pointerdown', stop, true);
      window.removeEventListener('keydown', stop, true);
    };
  }, [active]);
}
