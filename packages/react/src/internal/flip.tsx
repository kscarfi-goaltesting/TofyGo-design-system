import { useState, type ReactNode } from 'react';
import { useInterrupt } from './interrupt.ts';
import { useReducedMotion } from './reduced-motion.ts';

/**
 * Durum değişince başlayan dönüşü izler. Ekrana dokunulunca ya da tuşa basılınca dönüş son hâline geçer.
 * `from`: son dönüşten önceki durum. `cut`: dönüş yarıda kesildi, ardından gelen hareket de oynamaz.
 */
export function useTurn<State extends string>(state: State, onEnd?: (from: State) => void) {
  const [last, setLast] = useState({ state, from: state, cut: false });
  const turning = last.state !== state;
  const finish = (cut: boolean) => {
    if (!turning) return;
    setLast({ state, from: last.state, cut });
    onEnd?.(last.state);
  };
  useInterrupt(turning, () => finish(true));
  return { turning, from: turning ? last.state : last.from, cut: !turning && last.cut, end: () => finish(false) };
}

export interface FlipProps {
  /** Kapalıyken görünen yüz. */
  front: ReactNode;
  /** Açılınca görünen yüz. */
  back: ReactNode;
  open: boolean;
  turning: boolean;
  onEnd: () => void;
}

/**
 * İki yüz üst üste durur ve birlikte döner. Kutunun boyu uzun olan yüze uyar.
 * Azaltılmış harekette dönmez, yüz yerinde belirir. Süreyi `--_turn` verir.
 */
export function Flip({ front, back, open, turning, onEnd }: FlipProps) {
  const still = useReducedMotion();
  return (
    <span className="tg-flip" data-open={open || undefined} data-turning={turning || undefined} data-still={still || undefined} onAnimationEnd={(event) => event.animationName === 'tg-wait' && onEnd()}>
      <span className="tg-flip__side" aria-hidden={open || undefined}>
        {front}
      </span>
      <span className="tg-flip__side tg-flip__side--back" aria-hidden={!open || undefined}>
        {back}
      </span>
    </span>
  );
}
