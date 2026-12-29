import { useCallback, useRef, type RefObject } from 'react';
import type { HostInstance, ScrollViewInstance } from 'react-native';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import type { Head } from './screen.ts';

/**
 * `hold`: `room`, parçanın basıldığı andaki yeridir. Üstünde bir bölüm kapanınca parça parmağın altından kaymaz.
 * `middle`: ekran açılırken, görünmeyen parça ortada durur. `start`: yeni ekran gelirken yukarıda kalan başı görünür, başı görünen parça yerinde kalır.
 * İkisinde de kaydırma görünmez: ekran zaten değişmektedir. `room`: başından gösterilen parçanın üstünde kalan yer.
 * `then` ne kadar kaydırıldığını öğrenir.
 */
export type Reveal = (part: HostInstance | null, how?: 'middle' | 'start' | 'hold', room?: number, then?: (by: number) => void) => void;

/** Kayan kutunun dışında kalan parçayı görünür yere getirir: sonradan gelen ipucuna iner, hatalı alana çıkar. `room`: parçanın altında kalacak yer. */
export function useReveal(room?: number): {
  /** Kayan kutuya verilir. */
  ref: RefObject<ScrollViewInstance | null>;
  /** Kutunun o anki yeri. `onScroll` ile yazılır. */
  at: RefObject<number>;
  /** Görünür kılınan parçanın altında kalan yer: çubuktan taşan karakterin başı ve bir nefes. İçeriğin sonundaki pay kadardır. */
  clear: number;
  reveal: Reveal;
  /** Parçanın altı kutunun dışında ya da karakterin arkasında kalıyorsa ne kadar kaydırılacağını söyler, kutuyu kaydırmaz. */
  whenCovered: (part: HostInstance | null, then: (by: number) => void, head?: Head | null) => void;
} {
  const t = useTokens();
  const reduced = useReducedMotion();
  const ref = useRef<ScrollViewInstance>(null);
  const at = useRef(0);
  const clear = room ?? t.safeAreaScreen.padding.narrow + t.space.md;
  const above = t.space.md;
  const inset = t.answerOption.padding;
  const reveal = useCallback<Reveal>(
    (part, how, over = 0, then) =>
      part?.measureInWindow((_x, top, _width, height) => {
        ref.current?.measureInWindow((_left: number, start: number, _across: number, tall: number) => {
          // Üstünde köşedeki işarete de yer kalır. Sığmayan parçanın başı görünür.
          const below = top + height + clear - (start + tall);
          const hidden = below > 0 || top < start;
          const move =
            how === 'hold' ? top - over : how === 'start' ? Math.min(0, top - over - start) : how === 'middle' ? Number(hidden) * (top + height / 2 - start - tall / 2) : Math.min(Math.max(0, below), top - above - start);
          if (move === 0) return;
          then?.(move);
          ref.current?.scrollTo({ y: Math.max(0, at.current + move), animated: !reduced && how === undefined });
        });
      }),
    [above, clear, reduced],
  );
  const whenCovered = useCallback(
    (part: HostInstance | null, then: (by: number) => void, head?: Head | null) =>
      part?.measureInWindow((left, top, _width, height) => {
        ref.current?.measureInWindow((_left: number, start: number, _across: number, tall: number) => {
          const over = head && left < head.right ? Math.max(0, head.over) : 0;
          const below = top + height + over - (start + tall);
          // Karakterin saçı kartın iç payına girebilir, kelimeye değmez.
          if (below > Math.min(over, inset)) then(Math.min(below, top - above - start));
        });
      }),
    [above, inset],
  );
  return { ref, at, clear, reveal, whenCovered };
}
