import { useRef, useState, type KeyboardEvent } from 'react';
import { rovingIndex } from '@tofygo/core';

export interface RovingGroupOptions {
  count: number;
  isDisabled?: ((index: number) => boolean) | undefined;
  /** Sondan başa dönülsün mü? Izgarada dönülmez. */
  loop?: boolean | undefined;
  /** Durak her zaman bu öğedir: Tabs'ta seçili sekme. Verilmezse en son odaklanan. */
  at?: number | undefined;
}

/** Aynı satırdaki öğe sayısı. Sütunu CSS belirler, burada yalnızca okunur. */
const columnsOf = (nodes: readonly (HTMLElement | null)[]): number => {
  const first = nodes.find(Boolean);
  if (!first) return 1;
  return Math.max(1, nodes.filter((node) => node && Math.abs(node.offsetTop - first.offsetTop) < 2).length);
};

/**
 * Tek Tab durağı olan grup: ok tuşları, Home ve End odağı taşır, hiçbir şey seçmez.
 * Listede de ızgarada da çalışır.
 */
export function useRoving({ count, isDisabled = () => false, loop, at }: RovingGroupOptions) {
  const nodes = useRef<(HTMLElement | null)[]>([]);
  const [last, setLast] = useState(0);
  const open = Array.from({ length: count }, (_, index) => index).filter((index) => !isDisabled(index));
  const stop = open.includes(at ?? last) ? (at ?? last) : (open[0] ?? 0);
  return {
    /** Grubun kabına. */
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      const index = nodes.current.indexOf(document.activeElement as HTMLElement);
      if (index === -1 || event.altKey || event.ctrlKey || event.metaKey) return;
      const next = rovingIndex(event.key, index, { count, columns: columnsOf(nodes.current.slice(0, count)), loop, isDisabled });
      if (next === null) return;
      event.preventDefault();
      nodes.current[next]?.focus();
    },
    /** Gruptaki her öğeye. */
    item: (index: number) => ({
      ref: (node: HTMLElement | null) => {
        nodes.current[index] = node;
      },
      tabIndex: index === stop ? 0 : -1,
      onFocus: () => setLast(index),
    }),
  };
}
