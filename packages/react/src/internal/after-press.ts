import { useEffect, useRef } from 'react';

/**
 * Alandan çıkınca gelen cümle altındakileri aşağı iter. Kişi alandan bir butona basarak çıktıysa
 * buton parmağının altından kaçar ve basış sayılmaz. Verilen iş basış bitince yapılır; klavyede hemen.
 */
export function useAfterPress(): (work: () => void) => void {
  const isDown = useRef(false);
  const waiting = useRef<(() => void)[]>([]);
  useEffect(() => {
    let run: ReturnType<typeof setTimeout> | undefined;
    const down = () => {
      isDown.current = true;
    };
    const up = () => {
      isDown.current = false;
      // Tıklama olayı parmak kalktıktan sonra gelir.
      run = setTimeout(() => waiting.current.splice(0).forEach((work) => work()));
    };
    const events = [
      ['pointerdown', down],
      ['pointerup', up],
      ['pointercancel', up],
    ] as const;
    for (const [name, listen] of events) document.addEventListener(name, listen, true);
    return () => {
      clearTimeout(run);
      for (const [name, listen] of events) document.removeEventListener(name, listen, true);
    };
  }, []);
  return (work) => {
    if (isDown.current) waiting.current.push(work);
    else work();
  };
}
