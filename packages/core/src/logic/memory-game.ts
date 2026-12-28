import { useEffect, useEffectEvent, useState } from 'react';
import { systemClock, type Clock } from './clock.ts';
import { useMachine, type MachineSpec } from './machine.ts';
import { shuffle, type Random } from './random.ts';
import { timing } from './timing.ts';

/** Hafıza kartı. Aynı `pairId` iki kartta bulunur. */
export interface MemoryCard {
  id: string;
  pairId: string;
}

/** Kartın hâli. */
export type MemoryCardStatus = 'hidden' | 'flipped' | 'matched';

/** Oyunun durumu. */
export interface MemoryGameState {
  /** Açık duran, eşleşmemiş kartlar. En fazla iki. */
  open: readonly string[];
  /** Bulunan çiftler, bulunma sırasıyla. */
  matched: readonly string[];
  /** Açılan çift sayısı. Çocuğa puan olarak gösterilmez. */
  turns: number;
  done: boolean;
}

/** Oyunda olabilecekler. */
export type MemoryGameEvent = { type: 'flip'; id: string } | { type: 'close' };

/** Her çiftten iki kart çıkarır ve karıştırır. */
export function dealMemoryCards(pairIds: readonly string[], random?: Random): MemoryCard[] {
  return shuffle(
    pairIds.flatMap((pairId) => [
      { id: `${pairId}-a`, pairId },
      { id: `${pairId}-b`, pairId },
    ]),
    random,
  );
}

/** Hafıza oyunu. Eşleşen çift açık ve yerinde kalır; eşleşmeyen iki kart bir süre sonra kapanır. */
export function memoryGame(cards: readonly MemoryCard[]): MachineSpec<MemoryGameState, MemoryGameEvent> {
  const pairOf = (id: string | undefined) => cards.find((card) => card.id === id)?.pairId;
  const pairCount = new Set(cards.map((card) => card.pairId)).size;
  return {
    initial: { open: [], matched: [], turns: 0, done: pairCount === 0 },
    reduce(state, event) {
      if (event.type === 'close') return state.open.length === 2 ? { ...state, open: [] } : state;
      const pairId = pairOf(event.id);
      if (pairId === undefined || state.matched.includes(pairId)) return state;
      // İki kart açıkken yapılan dokunuş beklemez: ikisi kapanır, dokunulan açılır.
      const open = state.open.length === 2 ? [] : state.open;
      if (open.includes(event.id)) return state;
      const [first] = open;
      if (first === undefined) return { ...state, open: [event.id] };
      if (pairOf(first) !== pairId) return { ...state, open: [first, event.id], turns: state.turns + 1 };
      const matched = [...state.matched, pairId];
      return { open: [], matched, turns: state.turns + 1, done: matched.length === pairCount };
    },
  };
}

/** Kartın o andaki hâli. */
export function memoryCardStatus(state: MemoryGameState, card: MemoryCard): MemoryCardStatus {
  if (state.matched.includes(card.pairId)) return 'matched';
  return state.open.includes(card.id) ? 'flipped' : 'hidden';
}

/** `useMemoryGame` ayarları. */
export interface MemoryGameOptions {
  cards: readonly MemoryCard[];
  /** Çiftin ikinci kartı dönünce çalışır. */
  onMatch?: ((pairId: string) => void) | undefined;
  /** Son çiftin ikinci kartı dönünce, açılan çift sayısıyla çalışır. */
  onDone?: ((turns: number) => void) | undefined;
  /** Eşleşmeyen iki kartın açık kaldığı süre. */
  hold?: number | undefined;
  clock?: Clock | undefined;
}

/** Hafıza oyununu yürütür. Çift, ikinci kart dönüp yüzünü gösterince bulunmuş sayılır: sonuç dönen kartın önüne geçmez. */
export function useMemoryGame(options: MemoryGameOptions) {
  const { cards, onMatch, onDone, hold = timing.memoryHold, clock = systemClock } = options;
  const [state, send] = useMachine(memoryGame(cards));
  const { open, matched, done, turns } = state;
  /** Yüzü dönmüş çiftlerin sayısı. */
  const [seen, setSeen] = useState(0);
  const tell = useEffectEvent(() => {
    setSeen(matched.length);
    for (const pairId of matched.slice(seen)) onMatch?.(pairId);
    if (done) onDone?.(turns);
  });
  useEffect(() => {
    if (matched.length === seen) return;
    const timer = clock.setTimeout(tell, timing.memoryTurn);
    return () => clock.clearTimeout(timer);
  }, [matched, seen, clock]);
  useEffect(() => {
    if (open.length < 2) return;
    const timer = clock.setTimeout(() => send({ type: 'close' }), hold);
    return () => clock.clearTimeout(timer);
  }, [open, hold, clock, send]);
  return {
    ...state,
    done: done && matched.length === seen,
    status: (card: MemoryCard) => memoryCardStatus(state, card),
    flip: (id: string) => send({ type: 'flip', id }),
  };
}
