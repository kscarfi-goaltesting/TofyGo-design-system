import { useEffect, useState } from 'react';
import type { MomentName } from '../names/moments.ts';
import { useMoment } from './effects.ts';
import { timing } from './timing.ts';

/*
 * Uzun yol: 64 px'ten uzağa giden harf ya da kart kalkar, ötekilerin üstünden kayar, varınca yerine oturur.
 * Yolu `motion.slide`, oturması `motion.land` çizer. Varış anı `delay.land`dir.
 */

/** Yerine değen parçanın anı: ses ve titreşim basınca değil, varınca gelir. Arka arkaya gidenlerin her biri kendi varışında çalar. */
export function useLandingMoment(name: MomentName, still: boolean): () => void {
  const moment = useMoment();
  const [waiting] = useState(() => new Set<ReturnType<typeof setTimeout>>());
  useEffect(() => () => waiting.forEach(clearTimeout), [waiting]);
  return () => {
    // Azaltılmış harekette yol yoktur, parça hemen yerindedir.
    if (still) return void moment(name);
    const timer = setTimeout(() => {
      waiting.delete(timer);
      moment(name);
    }, timing.land);
    waiting.add(timer);
  };
}

/** Yolda kalkık duran parça. Varmadan yeniden taşınırsa inmeden yoluna devam eder. */
export function useCarried(still: boolean): readonly [carried: string | null, carry: (id: string) => void] {
  const [carried, setCarried] = useState<{ id: string } | null>(null);
  useEffect(() => {
    if (!carried) return;
    const timer = setTimeout(setCarried, timing.land, null);
    return () => clearTimeout(timer);
  }, [carried]);
  return [
    carried && carried.id,
    (id) => {
      if (!still) setCarried({ id });
    },
  ];
}
