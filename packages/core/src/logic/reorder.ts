import { useMachine, type MachineSpec } from './machine.ts';

/** Sıralamanın durumu. */
export interface ReorderState {
  /** Görünen sıra. Sürüklerken anında değişir. */
  order: readonly string[];
  /** Sürüklenen kare. */
  dragging: string | null;
  /** Sürükleme başlamadan önceki sıra. Vazgeçince buraya dönülür. */
  before: readonly string[] | null;
  /** Denetlendiyse her karenin sonucu; sıra değişince silinir. */
  result: Readonly<Record<string, 'correct' | 'not-yet'>> | null;
}

/** Sıralamada olabilecekler. */
export type ReorderEvent =
  | { type: 'move'; id: string; to: number }
  | { type: 'grab'; id: string }
  | { type: 'over'; index: number }
  | { type: 'drop' }
  | { type: 'cancel' }
  | { type: 'check'; answer: readonly string[] };

/** Öğeyi yeni yerine taşır, aslına dokunmaz. Sınırın dışı en yakın uca çekilir. */
export function moveItem<T>(items: readonly T[], from: number, to: number): readonly T[] {
  const target = Math.min(items.length - 1, Math.max(0, to));
  if (from < 0 || from >= items.length || from === target) return items;
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(target, 0, item as T);
  return next;
}

/** Sıralama sorusu: butonla ya da sürükleyerek. İkisi aynı kurala gider. */
export function reorder(ids: readonly string[]): MachineSpec<ReorderState, ReorderEvent> {
  const move = (state: ReorderState, id: string, to: number): ReorderState => {
    const order = moveItem(state.order, state.order.indexOf(id), to);
    return order === state.order ? state : { ...state, order, result: null };
  };
  return {
    initial: { order: ids, dragging: null, before: null, result: null },
    reduce(state, event) {
      switch (event.type) {
        case 'move':
          return state.dragging === null ? move(state, event.id, event.to) : state;
        case 'grab':
          if (state.dragging !== null || !state.order.includes(event.id)) return state;
          return { ...state, dragging: event.id, before: state.order };
        case 'over':
          return state.dragging === null ? state : move(state, state.dragging, event.index);
        case 'drop':
          return state.dragging === null ? state : { ...state, dragging: null, before: null };
        case 'cancel':
          return state.dragging === null ? state : { ...state, order: state.before ?? state.order, dragging: null, before: null };
        case 'check': {
          const result = Object.fromEntries(
            state.order.map((id, index) => [id, id === event.answer[index] ? ('correct' as const) : ('not-yet' as const)]),
          );
          return { ...state, dragging: null, before: null, result };
        }
      }
    },
  };
}

/** `useReorder` ayarları. */
export interface ReorderOptions {
  ids: readonly string[];
  /** Sıra kesinleşince: butonla taşınınca ya da bırakılınca. */
  onOrder?: ((order: readonly string[]) => void) | undefined;
}

/** Sıralamayı yürütür. */
export function useReorder(options: ReorderOptions) {
  const { ids, onOrder } = options;
  const [state, send] = useMachine(reorder(ids), (next, previous, event) => {
    const settled = event.type === 'move' || (event.type === 'drop' && next.order !== previous.before);
    if (settled) onOrder?.(next.order);
  });
  const { order, result } = state;
  return {
    ...state,
    isCorrect: result !== null && order.every((id) => result[id] === 'correct'),
    position: (id: string) => order.indexOf(id),
    canMove: (id: string, by: -1 | 1) => {
      const target = order.indexOf(id) + by;
      return target >= 0 && target < order.length;
    },
    move: (id: string, to: number) => send({ type: 'move', id, to }),
    moveBy: (id: string, by: -1 | 1) => send({ type: 'move', id, to: order.indexOf(id) + by }),
    grab: (id: string) => send({ type: 'grab', id }),
    over: (index: number) => send({ type: 'over', index }),
    drop: () => send({ type: 'drop' }),
    cancel: () => send({ type: 'cancel' }),
    check: (answer: readonly string[]) => send({ type: 'check', answer }),
  };
}
