import { useMachine, type MachineSpec } from './machine.ts';

/** Eşleme oyununun iki sütunu. */
export type MatchSide = 'left' | 'right';

/** Sütundaki bir parça. Aynı `pairId` iki sütunda birer kez bulunur. */
export interface MatchItem {
  id: string;
  pairId: string;
}

/** Parçanın hâli. */
export type MatchItemStatus = 'idle' | 'selected' | 'correct' | 'not-yet';

/** Oyunun durumu. */
export interface MatchPairsState {
  /** İlk dokunulan, eşi beklenen parça. */
  selected: { side: MatchSide; id: string } | null;
  /** Eşleşen çiftler. Yeşile döner, yerinde kalır. */
  matched: readonly string[];
  /** Son denenen ve henüz eşleşmeyen iki parça. */
  notYet: { left: string; right: string } | null;
  attempts: number;
  done: boolean;
}

/** Oyunda olabilecekler. `join` sürükleyip bırakmanın karşılığıdır. */
export type MatchPairsEvent =
  | { type: 'select'; side: MatchSide; id: string }
  | { type: 'join'; left: string; right: string }
  | { type: 'settle' };

/** Dokun ve eşle. Sürükleme isteğe bağlıdır, aynı kurala gider. */
export function matchPairs(left: readonly MatchItem[], right: readonly MatchItem[]): MachineSpec<MatchPairsState, MatchPairsEvent> {
  const pairOf = (side: MatchSide, id: string) => (side === 'left' ? left : right).find((item) => item.id === id)?.pairId;
  const pairCount = left.length;

  const join = (state: MatchPairsState, leftId: string, rightId: string): MatchPairsState => {
    const pairId = pairOf('left', leftId);
    const other = pairOf('right', rightId);
    if (pairId === undefined || other === undefined || state.matched.includes(pairId) || state.matched.includes(other)) return state;
    const attempts = state.attempts + 1;
    if (pairId !== other) return { ...state, selected: null, notYet: { left: leftId, right: rightId }, attempts };
    const matched = [...state.matched, pairId];
    return { selected: null, matched, notYet: null, attempts, done: matched.length === pairCount };
  };

  return {
    initial: { selected: null, matched: [], notYet: null, attempts: 0, done: pairCount === 0 },
    reduce(state, event) {
      switch (event.type) {
        case 'settle':
          return state.notYet === null ? state : { ...state, notYet: null };
        case 'join':
          return join(state, event.left, event.right);
        case 'select': {
          const { side, id } = event;
          const pairId = pairOf(side, id);
          if (pairId === undefined || state.matched.includes(pairId)) return state;
          const { selected } = state;
          if (selected === null || selected.side === side) {
            const same = selected?.id === id;
            return { ...state, selected: same ? null : { side, id }, notYet: null };
          }
          return side === 'right' ? join(state, selected.id, id) : join(state, id, selected.id);
        }
      }
    },
  };
}

/** Parçanın o andaki hâli. */
export function matchItemStatus(state: MatchPairsState, side: MatchSide, item: MatchItem): MatchItemStatus {
  if (state.matched.includes(item.pairId)) return 'correct';
  if (state.notYet?.[side] === item.id) return 'not-yet';
  return state.selected?.side === side && state.selected.id === item.id ? 'selected' : 'idle';
}

/** `useMatchPairs` ayarları. */
export interface MatchPairsOptions {
  left: readonly MatchItem[];
  right: readonly MatchItem[];
  onMatch?: ((pairId: string) => void) | undefined;
  onNotYet?: ((left: string, right: string) => void) | undefined;
  onDone?: ((attempts: number) => void) | undefined;
}

/** Eşleme oyununu yürütür. */
export function useMatchPairs(options: MatchPairsOptions) {
  const { left, right, onMatch, onNotYet, onDone } = options;
  const [state, send] = useMachine(matchPairs(left, right), (next, previous) => {
    const found = next.matched[previous.matched.length];
    if (found !== undefined) onMatch?.(found);
    if (next.notYet !== null && next.attempts > previous.attempts) onNotYet?.(next.notYet.left, next.notYet.right);
    if (next.done && !previous.done) onDone?.(next.attempts);
  });
  return {
    ...state,
    status: (side: MatchSide, item: MatchItem) => matchItemStatus(state, side, item),
    select: (side: MatchSide, id: string) => send({ type: 'select', side, id }),
    join: (leftId: string, rightId: string) => send({ type: 'join', left: leftId, right: rightId }),
    settle: () => send({ type: 'settle' }),
  };
}
