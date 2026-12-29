import { useEffect, useEffectEvent, useRef, useState } from 'react';
import type { StampPressProps } from '../components/StampPress.ts';
import { useMoment } from './effects.ts';
import { arrangeStamps, nearestStampPlace, stampMark, stampPlaceAt, stampRows, stepStampPlace, type StampPlace, type StampSheet } from './stamp-page.ts';
import { stampMaxTilt, stampTurn } from './stamp.ts';
import { timing } from './timing.ts';

/** `ready`: damga elde, `down`: kâğıtta, `up`: kalkıyor ve izi kaldı, `done`: gitti. */
export type StampPressPhase = 'ready' | 'down' | 'up' | 'done';

/** Damga basılı dururken elde duyulan vuruşlar. */
const ticks = 6;
/** Butonla basılan damga bu kadar mürekkep bırakır: iz doluya yakındır, kâğıdın dokusu kaybolmaz. */
const byButton = 0.8;
/** Parmağın yana kayması damgayı döndürür: bir derece kaç piksel. */
const pixelsPerDegree = 4;

/**
 * Damganın elle basılması. Yer, süre ve açı burada tutulur; parmağı, fareyi ve tuşu platform okur.
 * Basılan iz geri alınmaz: uygulama `value` vermese de sayfada kalır.
 */
export function useStampPress({ city, stamps, value, onStamp, reduced }: Pick<StampPressProps, 'city' | 'stamps' | 'value' | 'onStamp'> & { reduced: boolean }) {
  const moment = useMoment();
  const rows = stampRows(stamps.length);
  // Basılmış damgaların dışında kalan her yer çocuğundur.
  const taken = arrangeStamps(stamps.filter((stamp) => stamp.stamped && stamp.city !== city), rows);

  const [phase, setPhase] = useState<StampPressPhase>('ready');
  // Damga ilk boş yerin ortasında ve altında bekler: elde kalkık durduğu için üst sıranın yazısına yaklaşır.
  const [place, setPlace] = useState(() => ({ ...nearestStampPlace({ seat: 0, shift: 0.5, drop: 0.5 }, rows, taken), shift: 0.5, drop: 1 }));
  const own = stampTurn(city) * stampMaxTilt;
  const [turn, setTurn] = useState(own);
  /** Parmak kalktığında kâğıda geçmiş mürekkep. */
  const [ink, setInk] = useState<number>();
  const [left, setLeft] = useState(value);
  const mark = value ?? left;
  const now = phase === 'ready' && mark ? 'done' : phase;
  const since = useRef(0);
  /** Basan. Olaylar çizimden hızlı gelir: basıp hemen bırakan çocuğun damgası kâğıtta basılı kalmaz. */
  const holder = useRef<'hand' | 'button'>(undefined);

  const down = (who: 'hand' | 'button', amount?: number) => {
    if (now !== 'ready' || holder.current) return;
    holder.current = who;
    since.current = performance.now();
    setInk(amount);
    setPhase('down');
    moment('stamp');
  };
  const isHeld = () => holder.current === 'hand' && ink === undefined;
  const release = () => {
    if (isHeld()) setInk(Math.min(1, (performance.now() - since.current) / timing.stampSoak));
  };
  const move = (at: StampPlace) => {
    if (now === 'ready' && !holder.current) setPlace(nearestStampPlace(at, rows, taken));
  };

  // Mürekkep kâğıda işlerken parmak bunu duyar.
  const tick = useEffectEvent(() => moment('step'));
  const leave = useEffectEvent(() => {
    const print = stampMark(place, rows, turn, ink!);
    setLeft(print);
    setPhase('up');
    onStamp?.(print);
  });
  useEffect(() => {
    const after = (ms: number, next: () => void) => setTimeout(next, reduced ? 0 : ms);
    const timers: ReturnType<typeof setTimeout>[] = [];
    if (phase === 'up') timers.push(after(timing.stampAway, () => setPhase('done')));
    // Kısa dokunuşta da damga kâğıda değer, sonra kalkar.
    else if (phase === 'down' && ink !== undefined) timers.push(after(since.current + timing.place - performance.now(), leave));
    else if (phase === 'down') {
      if (holder.current === 'button') timers.push(after(byButton * timing.stampSoak, () => setInk(byButton)));
      for (let index = 1; index <= ticks; index++) timers.push(setTimeout(tick, (index * timing.stampSoak) / ticks));
    }
    return () => timers.forEach(clearTimeout);
  }, [phase, ink, reduced]);

  return {
    phase: now,
    mark,
    /** Damganın durduğu ya da ineceği yer ve açısı. */
    place,
    turn,
    /** Sayfada çizilecek yerler. Basmadan önce bu şehrin yeri damganın ineceği yerdir, sonra orada izi kalır. */
    sheet: arrangeStamps(stamps.map((stamp) => (stamp.city === city ? { ...stamp, stamped: !!mark, mark: mark ?? stampMark(place, rows, turn, 0) } : stamp)), rows),
    /** Damga taşınıyor, köşesi kâğıdın bu noktasında: ineceği yer oraya en yakın boş yerdir. */
    carry: (corner: { x: number; y: number }, sheet: StampSheet) => move(stampPlaceAt(corner, sheet, rows)),
    /** Ok tuşu. */
    step: (way: readonly [number, number]) => move(stepStampPlace(place, way, rows, taken)),
    /** Parmak indi ve duruyor. */
    press: () => down('hand'),
    /** Kısa dokunuş: basar ve kalkar. Damga kâğıttaysa parmağın kalkmasıdır. */
    tap: () => (holder.current ? release() : down('hand', 0)),
    /** Buton ve ekran okuyucu: yeri ve süreyi kendi seçer. */
    auto: () => down('button'),
    /** Basılıyken parmak yana kaydı, piksel. */
    lean: (dx: number) => {
      if (isHeld()) setTurn(Math.min(stampMaxTilt, Math.max(-stampMaxTilt, own + dx / pixelsPerDegree)));
    },
    /** Parmak kalktı. */
    release,
  };
}
