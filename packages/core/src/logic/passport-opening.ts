import { useEffect, useEffectEvent, useState } from 'react';
import { useMoment } from './effects.ts';
import { timing } from './timing.ts';

/** Pasaport açılır: kâğıt hışırdar, sayfa yatışınca `true` döner ve yeni damga iner. Azaltılmış harekette beklenmez. */
export function usePassportOpening(reduced: boolean): boolean {
  const moment = useMoment();
  const [settled, setSettled] = useState(false);
  const rustle = useEffectEvent(() => {
    moment('passport-open');
  });
  useEffect(() => {
    rustle();
    const timer = setTimeout(() => setSettled(true), timing.passportOpen);
    return () => clearTimeout(timer);
  }, []);
  return settled || reduced;
}
