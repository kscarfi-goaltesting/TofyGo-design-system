import { Children, type CSSProperties, type ReactNode } from 'react';
import { letterWidth, longestWord } from '@tofygo/core';

/**
 * Kelime ortadan bölünmez: en uzun kelime kaba sığmıyorsa yazı o kadar küçülür. Kap, iç payını `--tg-inset` ile söyler.
 * `letter` yazı tipinde sıradan bir harfin enidir. İçinde yazıdan başka bir parça varsa ölçülmez.
 */
export function Whole({ children, letter = letterWidth }: { children: ReactNode; letter?: number }) {
  const parts = Children.toArray(children);
  if (parts.some((part) => typeof part === 'object')) return children;
  return (
    <span className="tg-whole" style={{ '--_longest': longestWord(parts.join('')) * letter } as CSSProperties}>
      {children}
    </span>
  );
}
