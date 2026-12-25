import { useCallback, useRef, type RefObject } from 'react';
import type { HostInstance, ScrollViewInstance } from 'react-native';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';

/** Kayan kutunun dışında kalan parçayı görünür yere getirir: sonradan gelen ipucuna iner, hatalı alana çıkar. */
export function useReveal(): {
  /** Kayan kutuya verilir. */
  ref: RefObject<ScrollViewInstance | null>;
  /** Kutunun o anki yeri. `onScroll` ile yazılır. */
  at: RefObject<number>;
  /** Görünür kılınan parçanın altında kalan yer: çubuktan taşan karakterin başı ve bir nefes. İçeriğin sonundaki pay kadardır. */
  clear: number;
  reveal: (part: HostInstance | null) => void;
} {
  const t = useTokens();
  const reduced = useReducedMotion();
  const ref = useRef<ScrollViewInstance>(null);
  const at = useRef(0);
  const clear = t.safeAreaScreen.padding + t.space.md;
  const above = t.space.md;
  const reveal = useCallback(
    (part: HostInstance | null) =>
      part?.measureInWindow((_x, top, _width, height) => {
        ref.current?.measureInWindow((_left: number, start: number, _across: number, room: number) => {
          // Üstünde köşedeki işarete de yer kalır. Sığmayan parçanın başı görünür.
          const below = top + height + clear - (start + room);
          const move = Math.min(Math.max(0, below), top - above - start);
          if (move !== 0) ref.current?.scrollTo({ y: at.current + move, animated: !reduced });
        });
      }),
    [above, clear, reduced],
  );
  return { ref, at, clear, reveal };
}
