import { useEffect, useRef, useState } from 'react';
import { timing } from './timing.ts';

/** Videonun kontrolleri: oynarken son dokunuştan bir süre sonra çekilir, `wake` ile döner. */
export function useMediaControls(playing: boolean): { shown: boolean; wake: () => void } {
  const [shown, setShown] = useState(true);
  const [was, setWas] = useState(playing);
  // Oynatma durumu değişince kontroller aynı çizimde görünür, bir kare gecikmez.
  if (was !== playing) {
    setWas(playing);
    setShown(true);
  }
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const rest = () => {
    timer.current = setTimeout(() => setShown(false), timing.videoControls);
  };
  const wake = () => {
    clearTimeout(timer.current);
    setShown(true);
    if (playing) rest();
  };
  useEffect(() => {
    if (!playing) return;
    rest();
    return () => clearTimeout(timer.current);
  }, [playing]);
  return { shown, wake };
}
