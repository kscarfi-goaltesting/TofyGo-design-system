import { useEffect, useEffectEvent } from 'react';
import { useMoment } from './effects.ts';
import { useMachine, type MachineSpec } from './machine.ts';
import { shuffle, type Random } from './random.ts';
import { timing } from './timing.ts';

/** Tepsideki bir harf. */
export interface SpellLetter {
  id: string;
  letter: string;
}

/** Harf yerinin hâli. `gap`: "ice cream" içindeki boşluk gibi, çocuğun doldurmadığı yer. */
export type SpellSlotStatus = 'gap' | 'empty' | 'filled' | 'correct' | 'not-yet';

/** Oyunun durumu. */
export interface SpellState {
  /** Her yerde duran harfin kimliği; boşsa `null`. */
  slots: readonly (string | null)[];
  /** Doğru bulunan yerler. Harf orada kalır. Boşluk ve tire baştan yerindedir. */
  fixed: readonly boolean[];
  phase: 'filling' | 'correct' | 'not-yet';
  attempts: number;
}

/** Oyunda olabilecekler. */
export type SpellEvent =
  | { type: 'place'; id: string; slot?: number | undefined }
  | { type: 'type'; letter: string }
  | { type: 'remove'; slot: number }
  | { type: 'back' }
  | { type: 'settle' };

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
const isGap = (char: string) => /[\s\-'’]/.test(char);

/** Kelimenin harflerinden karışık bir tepsi kurar. İstenirse fazladan harf eklenir. Boşluk ve tire tepsiye girmez. */
export function dealLetters(word: string, extra: readonly string[] = [], random?: Random): SpellLetter[] {
  return shuffle(
    [...word, ...extra].filter((letter) => !isGap(letter)).map((letter, index) => ({ id: `${letter}-${index}`, letter })),
    random,
  );
}

/**
 * Harf dizme. Son harf konunca kelime kendiliğinden denetlenir.
 * Doğru harfler yerinde kalır, öbürleri `settle` ile tepsiye döner.
 */
export function spell(word: string, letters: readonly SpellLetter[]): MachineSpec<SpellState, SpellEvent> {
  const target = [...word];
  const gaps = target.map(isGap);
  const nextSlot = (state: SpellState) => state.slots.findIndex((id, index) => id === null && !gaps[index]);
  const letterOf = (id: string | null) => letters.find((item) => item.id === id)?.letter;

  const check = (state: SpellState): SpellState => {
    if (nextSlot(state) >= 0) return state;
    const fixed = state.slots.map((id, index) => gaps[index] || same(letterOf(id) ?? '', target[index] ?? ''));
    return { ...state, fixed, attempts: state.attempts + 1, phase: fixed.every(Boolean) ? 'correct' : 'not-yet' };
  };
  /** "Henüz değil"den sonra yerinde olmayan harfler tepsiye döner. */
  const settle = (state: SpellState): SpellState =>
    state.phase === 'not-yet' ? { ...state, phase: 'filling', slots: state.slots.map((id, index) => (state.fixed[index] ? id : null)) } : state;

  const place = (from: SpellState, id: string, slot?: number): SpellState => {
    const state = settle(from);
    const index = slot ?? nextSlot(state);
    if (letterOf(id) === undefined || index < 0 || index >= target.length || state.fixed[index]) return from;
    const current = state.slots.indexOf(id);
    if (current === index || (current >= 0 && state.fixed[current])) return from;
    const slots = [...state.slots];
    // Dolu yere bırakılan harf, geldiği yerdekiyle yer değiştirir.
    if (current >= 0) slots[current] = slots[index] ?? null;
    slots[index] = id;
    return check({ ...state, slots });
  };

  return {
    initial: { slots: target.map(() => null), fixed: gaps, phase: gaps.every(Boolean) ? 'correct' : 'filling', attempts: 0 },
    reduce(state, event) {
      if (state.phase === 'correct') return state;
      switch (event.type) {
        case 'settle':
          return settle(state);
        case 'place':
          return place(state, event.id, event.slot);
        case 'type': {
          const { slots } = settle(state);
          const next = letters.find((item) => same(item.letter, event.letter) && !slots.includes(item.id));
          return next ? place(state, next.id) : state;
        }
        case 'remove': {
          const open = settle(state);
          if (open.fixed[event.slot] || (open.slots[event.slot] ?? null) === null) return open;
          return { ...open, slots: open.slots.map((id, index) => (index === event.slot ? null : id)) };
        }
        case 'back': {
          const open = settle(state);
          const last = open.slots.reduce((found, id, index) => (id !== null && !open.fixed[index] ? index : found), -1);
          return last < 0 ? open : { ...open, slots: open.slots.map((id, index) => (index === last ? null : id)) };
        }
      }
    },
  };
}

/** Harf yerinin o andaki hâli. */
export function spellSlotStatus(state: SpellState, slot: number): SpellSlotStatus {
  if ((state.slots[slot] ?? null) === null) return state.fixed[slot] ? 'gap' : 'empty';
  if (state.fixed[slot]) return 'correct';
  return state.phase === 'not-yet' ? 'not-yet' : 'filled';
}

/** `useSpell` ayarları. */
export interface SpellOptions {
  word: string;
  letters: readonly SpellLetter[];
  onCorrect?: ((attempts: number) => void) | undefined;
  onNotYet?: ((attempts: number) => void) | undefined;
}

/** Harf dizme oyununu yürütür. */
export function useSpell(options: SpellOptions) {
  const { word, letters, onCorrect, onNotYet } = options;
  const [state, send] = useMachine(spell(word, letters), (next, previous) => {
    if (next.attempts === previous.attempts) return;
    if (next.phase === 'correct') onCorrect?.(next.attempts);
    else onNotYet?.(next.attempts);
  });
  return {
    ...state,
    isDone: state.phase === 'correct',
    slotStatus: (slot: number) => spellSlotStatus(state, slot),
    /** Yerdeki harf. */
    letterAt: (slot: number) => letters.find((item) => item.id === state.slots[slot]) ?? null,
    isPlaced: (id: string) => state.slots.includes(id),
    place: (id: string, slot?: number) => send({ type: 'place', id, slot }),
    type: (letter: string) => send({ type: 'type', letter }),
    remove: (slot: number) => send({ type: 'remove', slot }),
    back: () => send({ type: 'back' }),
    settle: () => send({ type: 'settle' }),
  };
}

/**
 * Sonuç son harfin inişini bekler: önce harfin sesi duyulur, sonra kelimeninki, uygulamaya da o an haber gider.
 * Sonuç çubuğu böylece harf yoldayken açılmaz.
 */
export function useSpellOutcome(
  { phase, attempts, settle }: Pick<ReturnType<typeof useSpell>, 'phase' | 'attempts' | 'settle'>,
  { onCorrect, onNotYet, still }: Pick<SpellOptions, 'onCorrect' | 'onNotYet'> & { still: boolean },
): void {
  const moment = useMoment();
  const play = useEffectEvent((outcome: 'correct' | 'not-yet') => {
    moment(outcome);
  });
  const tell = useEffectEvent((outcome: 'correct' | 'not-yet') => (outcome === 'correct' ? onCorrect : onNotYet)?.(attempts));
  const send = useEffectEvent(settle);
  // Azaltılmış harekette harf yol almaz, işaret beklemez; ses ve haber de beklemez.
  const wait = useEffectEvent((time: number) => (still ? 0 : time));
  useEffect(() => {
    if (phase === 'filling') return;
    let told = false;
    const report = () => {
      if (!told) tell(phase);
      told = true;
    };
    // İşaret renkten sonra belirir. "Henüz değil"in tek notası onu da bekler; "doğru"nun ikinci notası zaten ona düşer.
    const timers = [setTimeout(report, wait(timing.land)), setTimeout(play, wait(phase === 'correct' ? timing.land : timing.land + timing.answerColor), phase)];
    if (phase === 'not-yet') timers.push(setTimeout(send, wait(timing.land) + timing.memoryHold));
    return () => {
      timers.forEach(clearTimeout);
      // Beklemeden yeni harf koyan çocuğun denemesi de sayılır.
      report();
    };
  }, [phase]);
}
