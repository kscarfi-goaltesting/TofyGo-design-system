import { useEffect, useEffectEvent, useState } from 'react';
import { useMoment } from './effects.ts';
import { useFresh } from './fresh.ts';
import { moveItem, useReorder } from './reorder.ts';

/** `useFrameOrder` ayarları. */
export interface FrameOrderOptions {
  ids: readonly string[];
  answer: readonly string[] | undefined;
  checked: boolean | undefined;
  onOrder: ((order: readonly string[]) => void) | undefined;
}

/** Sıralamanın kuralları: yerini bulan kare kilitlenir, öbürleri onun üstünden atlayarak yer değiştirir. */
export function useFrameOrder({ ids, answer, checked = false, onOrder }: FrameOrderOptions) {
  const { order, move } = useReorder({ ids });
  /** Son denetimdeki sıra. `checked` her `true` olduğunda yenilenir. */
  const [seen, setSeen] = useState({ checked, order: checked ? order : null });
  if (seen.checked !== checked) setSeen({ checked, order: checked ? order : seen.order });

  const isPlaced = (id: string) => seen.order !== null && seen.order.indexOf(id) === answer?.indexOf(id);
  /** Karelerin oynayabildiği yerler. */
  const free = order.flatMap((id, index) => (isPlaced(id) ? [] : [index]));

  // Yanlış sıra, işaretler belirirken tek notayla söylenir. Doğrunun sesi sonuç çubuğunundur.
  const moment = useMoment();
  const wrong = seen.order === order && free.length > 0;
  const [times] = useFresh(wrong);
  const tell = useEffectEvent(() => moment('not-yet'));
  useEffect(() => {
    if (wrong && times > 0) tell();
  }, [wrong, times]);

  /** Sırayı uygular. Kare kare gider: kural tek yerdedir. */
  const apply = (next: readonly string[]) => next.forEach((id, index) => move(id, index));
  /** Kareyi boş yerlerden birine taşır; yerinde duran kareler kıpırdamaz. Yeni sırayı döner. `now`: henüz çizilmemiş sıra. */
  const place = (id: string, to: number, now: readonly string[] = order): readonly string[] => {
    const moved = moveItem(free.map((index) => now[index]!), free.indexOf(now.indexOf(id)), free.indexOf(to));
    const next = [...now];
    free.forEach((slot, index) => (next[slot] = moved[index]!));
    apply(next);
    return next;
  };

  return {
    order,
    free,
    apply,
    place,
    /** Bir önceki ya da bir sonraki oynayabilir yer. Yoksa `undefined`. */
    next: (id: string, by: -1 | 1) => free[free.indexOf(order.indexOf(id)) + by],
    status: (id: string) => (isPlaced(id) ? ('correct' as const) : seen.order === order ? ('not-yet' as const) : null),
    isDone: seen.order !== null && free.length === 0,
    commit: (next: readonly string[]) => onOrder?.(next),
  };
}
