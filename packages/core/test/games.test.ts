import { describe, expect, it } from 'vitest';
import {
  dealLetters,
  dealMemoryCards,
  guestSpot,
  hiddenObjects,
  inHalves,
  matchItemStatus,
  matchPairs,
  memoryCardStatus,
  memoryGame,
  moveItem,
  reorder,
  runMachine,
  spell,
  spellGroups,
  spellSlotStatus,
  type MemoryGameEvent,
  type SpellEvent,
} from '../src/logic/index.ts';
import { seededRandom } from './helpers.ts';

describe('hafıza oyunu', () => {
  const cards = [
    { id: 'cat-a', pairId: 'cat' },
    { id: 'cat-b', pairId: 'cat' },
    { id: 'dog-a', pairId: 'dog' },
    { id: 'dog-b', pairId: 'dog' },
  ];
  const game = memoryGame(cards);
  const flip = (id: string): MemoryGameEvent => ({ type: 'flip', id });
  const statuses = (state: typeof game.initial) => cards.map((card) => memoryCardStatus(state, card));

  it('her çiftten iki kart dağıtır', () => {
    const dealt = dealMemoryCards(['cat', 'dog', 'fish'], seededRandom(7));
    expect(dealt).toHaveLength(6);
    expect(new Set(dealt.map((card) => card.id)).size).toBe(6);
    expect(dealt.filter((card) => card.pairId === 'dog')).toHaveLength(2);
  });

  it('eşleşen çift açık kalır', () => {
    const state = runMachine(game, [flip('cat-a'), flip('cat-b')]);
    expect(statuses(state)).toEqual(['matched', 'matched', 'hidden', 'hidden']);
    expect(state).toMatchObject({ turns: 1, done: false });
    expect(game.reduce(state, flip('cat-a'))).toBe(state);
  });

  it('eşleşmeyen iki kart açık durur, sonra kapanır', () => {
    const state = runMachine(game, [flip('cat-a'), flip('dog-a')]);
    expect(statuses(state)).toEqual(['flipped', 'hidden', 'flipped', 'hidden']);
    expect(statuses(game.reduce(state, { type: 'close' }))).toEqual(['hidden', 'hidden', 'hidden', 'hidden']);
  });

  it('beklemeyen çocuk üçüncü karta dokununca ilk ikisi kapanır', () => {
    const state = runMachine(game, [flip('cat-a'), flip('dog-a'), flip('dog-b')]);
    expect(statuses(state)).toEqual(['hidden', 'hidden', 'hidden', 'flipped']);
  });

  it('aynı karta iki kez dokunmak ve bilinmeyen kart bir şey değiştirmez', () => {
    const state = runMachine(game, [flip('cat-a')]);
    expect(game.reduce(state, flip('cat-a'))).toBe(state);
    expect(game.reduce(state, flip('yok'))).toBe(state);
    expect(game.reduce(state, { type: 'close' })).toBe(state);
  });

  it('bütün çiftler bulununca biter', () => {
    const state = runMachine(game, [flip('cat-a'), flip('dog-a'), { type: 'close' }, flip('cat-a'), flip('cat-b'), flip('dog-b'), flip('dog-a')]);
    expect(state).toEqual({ open: [], matched: ['cat', 'dog'], turns: 3, done: true });
    expect(memoryGame([]).initial.done).toBe(true);
  });
});

describe('eşleme', () => {
  const left = [
    { id: 'l1', pairId: 'cat' },
    { id: 'l2', pairId: 'dog' },
  ];
  const right = [
    { id: 'r1', pairId: 'dog' },
    { id: 'r2', pairId: 'cat' },
  ];
  const game = matchPairs(left, right);

  it('iki dokunuşla eşler; hangi sütundan başlandığı fark etmez', () => {
    const fromLeft = runMachine(game, [{ type: 'select', side: 'left', id: 'l1' }, { type: 'select', side: 'right', id: 'r2' }]);
    const fromRight = runMachine(game, [{ type: 'select', side: 'right', id: 'r2' }, { type: 'select', side: 'left', id: 'l1' }]);
    expect(fromLeft).toEqual(fromRight);
    expect(fromLeft).toMatchObject({ matched: ['cat'], selected: null, attempts: 1 });
    expect(matchItemStatus(fromLeft, 'left', { id: 'l1', pairId: 'cat' })).toBe('correct');
  });

  it('sürükleme dokunuşla aynı sonucu verir', () => {
    const tapped = runMachine(game, [{ type: 'select', side: 'left', id: 'l2' }, { type: 'select', side: 'right', id: 'r1' }]);
    expect(runMachine(game, [{ type: 'join', left: 'l2', right: 'r1' }])).toEqual(tapped);
  });

  it('tutmayan çift geri döner, hiçbir eşleşme bozulmaz', () => {
    const state = runMachine(game, [{ type: 'join', left: 'l1', right: 'r2' }, { type: 'join', left: 'l2', right: 'r2' }]);
    expect(state.matched).toEqual(['cat']);
    expect(state.notYet).toBeNull();
    const missed = runMachine(game, [{ type: 'join', left: 'l1', right: 'r1' }]);
    expect(missed.notYet).toEqual({ left: 'l1', right: 'r1' });
    expect(matchItemStatus(missed, 'right', { id: 'r1', pairId: 'dog' })).toBe('not-yet');
    expect(game.reduce(missed, { type: 'settle' }).notYet).toBeNull();
  });

  it('aynı parçaya yeniden dokununca seçim kalkar, aynı sütunda seçim değişir', () => {
    const state = runMachine(game, [{ type: 'select', side: 'left', id: 'l1' }]);
    expect(game.reduce(state, { type: 'select', side: 'left', id: 'l1' }).selected).toBeNull();
    expect(game.reduce(state, { type: 'select', side: 'left', id: 'l2' }).selected).toEqual({ side: 'left', id: 'l2' });
  });

  it('hepsi eşlenince biter', () => {
    expect(runMachine(game, [{ type: 'join', left: 'l1', right: 'r2' }, { type: 'join', left: 'l2', right: 'r1' }])).toMatchObject({ done: true, attempts: 2 });
  });
});

describe('harf dizme', () => {
  const letters = ['t', 'c', 'a', 'x'].map((letter) => ({ id: letter, letter }));
  const game = spell('cat', letters);
  const place = (id: string, slot?: number): SpellEvent => ({ type: 'place', id, slot });
  const slots = (state: typeof game.initial) => state.slots.map((_, index) => spellSlotStatus(state, index));

  it('son harf konunca kendiliğinden denetler', () => {
    const state = runMachine(game, [place('c'), place('a'), place('t')]);
    expect(state).toMatchObject({ phase: 'correct', attempts: 1 });
    expect(slots(state)).toEqual(['correct', 'correct', 'correct']);
    expect(game.reduce(state, { type: 'back' })).toBe(state);
  });

  it('doğru harf yerinde kalır, öbürü tepsiye döner', () => {
    const state = runMachine(game, [place('c'), place('x'), place('t')]);
    expect(slots(state)).toEqual(['correct', 'not-yet', 'correct']);
    const settled = game.reduce(state, { type: 'settle' });
    expect(settled.slots).toEqual(['c', null, 't']);
    expect(slots(settled)).toEqual(['correct', 'empty', 'correct']);
  });

  it('hareket beklenmez: yeni harf tepsiye dönenlerin yerine geçer', () => {
    const state = runMachine(game, [place('c'), place('x'), place('t'), place('a')]);
    expect(state).toMatchObject({ phase: 'correct', attempts: 2 });
  });

  it('yerinde olan harf ne kaldırılır ne de üstüne konur', () => {
    const settled = runMachine(game, [place('c'), place('x'), place('t'), { type: 'settle' }]);
    expect(game.reduce(settled, { type: 'remove', slot: 0 })).toBe(settled);
    expect(game.reduce(settled, place('a', 0))).toBe(settled);
    expect(game.reduce(settled, { type: 'back' })).toBe(settled);
  });

  it('dolu yere bırakılan harf yer değiştirir', () => {
    const state = runMachine(game, [place('a', 0), place('c', 1), place('a', 1)]);
    expect(state.slots).toEqual(['c', 'a', null]);
  });

  it('klavyeyle yazılır, büyük küçük harf fark etmez, geri tuşu son harfi kaldırır', () => {
    const state = runMachine(game, [{ type: 'type', letter: 'C' }, { type: 'type', letter: 'x' }, { type: 'back' }, { type: 'type', letter: 'a' }]);
    expect(state.slots).toEqual(['c', 'a', null]);
    expect(game.reduce(state, { type: 'type', letter: 'z' })).toBe(state);
    expect(game.reduce(state, { type: 'type', letter: 'c' })).toBe(state);
  });

  it('kelimenin harflerini dağıtır, istenen fazlayı ekler', () => {
    const dealt = dealLetters('apple', ['x'], seededRandom(3));
    expect(dealt.map((item) => item.letter).sort()).toEqual(['a', 'e', 'l', 'p', 'p', 'x']);
    expect(new Set(dealt.map((item) => item.id)).size).toBe(6);
  });

  it('uzun dizi ortasından bölünür, üç harf bölünmez', () => {
    expect(inHalves([...'camera'])).toEqual([
      ['c', 'a', 'm'],
      ['e', 'r', 'a'],
    ]);
    expect(inHalves([...'apple']).map((half) => half.length)).toEqual([3, 2]);
    expect(inHalves([...'cat'])).toEqual([['c', 'a', 't']]);
    expect(inHalves([])).toEqual([]);
    expect(spellGroups('ice cream')).toEqual([
      [[0, 1, 2]],
      [
        [4, 5, 6],
        [7, 8],
      ],
    ]);
  });

  it('iki kelimelik sözcükte boşluk baştan yerindedir', () => {
    const word = 'ice cream';
    const dealt = dealLetters(word);
    expect(dealt).toHaveLength(8);
    const two = spell(word, dealt);
    expect(spellSlotStatus(two.initial, 3)).toBe('gap');
    const typed = runMachine(two, [...'icecream'].map((letter): SpellEvent => ({ type: 'type', letter })));
    expect(typed).toMatchObject({ phase: 'correct', attempts: 1 });
    expect(spellSlotStatus(typed, 3)).toBe('gap');
  });
});

describe('gizli nesne', () => {
  const game = hiddenObjects(['key', 'hat', 'map']);

  it('çocuk hangisini bulursa o sayılır', () => {
    const state = runMachine(game, [{ type: 'tap', id: 'hat' }]);
    expect(state).toMatchObject({ found: ['hat'], target: 'key', done: false });
    expect(game.reduce(state, { type: 'tap', id: 'hat' })).toBe(state);
  });

  it('dört boş dokunuştan sonra aranan nesnenin yerini gösterir', () => {
    const three = runMachine(game, [{ type: 'tap' }, { type: 'tap' }, { type: 'tap' }]);
    expect(three.hinted).toBeNull();
    expect(game.reduce(three, { type: 'tap' }).hinted).toBe('key');
  });

  it('ipucu istenebilir, aranan nesne değişince kapanır', () => {
    const state = runMachine(game, [{ type: 'hint' }]);
    expect(state.hinted).toBe('key');
    expect(game.reduce(state, { type: 'aim', id: 'map' })).toMatchObject({ target: 'map', hinted: null, tries: 0 });
    expect(game.reduce(state, { type: 'aim', id: 'yok' })).toBe(state);
  });

  it('hepsi bulununca biter ve dokunuş bir şey değiştirmez', () => {
    const state = runMachine(game, [{ type: 'tap', id: 'map' }, { type: 'tap', id: 'key' }, { type: 'tap', id: 'hat' }]);
    expect(state).toMatchObject({ done: true, target: null, found: ['map', 'key', 'hat'] });
    expect(game.reduce(state, { type: 'tap' })).toBe(state);
  });

  it('sevinen karakter aranan nesnenin önünde durmaz: önce sağ köşeye bakar, iki köşe de doluysa gelmez', () => {
    const at = (x: number, y: number, width = 0.1, height = 0.2) => ({ id: String(x), text: 'cup', x, y, width, height });
    const figure = { narrow: 128, wide: 200, frame: { inline: 0.16, bottom: 0.08 }, trim: { top: 0.06, start: 0.26, end: 0.3 } };
    const spot = (objects: Parameters<typeof guestSpot>[0], width = 340) => guestSpot(objects, { width, height: (width * 9) / 16, touch: 48, edge: 8 }, figure);
    const [left, middle, right] = [at(0.05, 0.7), at(0.45, 0.7), at(0.85, 0.7)];
    expect(spot([left, middle])).toHaveProperty('right');
    expect(spot([middle, right])).toHaveProperty('left');
    expect(spot([left, right])).toBeUndefined();
    // Başının üstünde kalan nesneyi örtmez.
    expect(spot([left, at(0.85, 0.02)])).toHaveProperty('right');
    // Son nesne bulununca aranan kalmaz: karakter hep gelir.
    expect(spot([at(0, 0.5, 1, 0.5)])).toHaveProperty('right');
    // Çizimin kendisi resmin kenarındadır, saydam payı taşar. Resim büyüdükçe karakter de büyür, iki boyun arasında kalır.
    expect(spot([left])!.right).toBeCloseTo(-0.14 * 128);
    expect(spot([right])!.left).toBeCloseTo(-0.1 * 128);
    expect([240, 340, 600, 680, 1200].map((width) => Math.round(spot([left], width)!.width / 0.68))).toEqual([128, 128, 180, 200, 200]);
  });
});

describe('sıralama', () => {
  const frames = reorder(['a', 'b', 'c', 'd']);

  it('öğeyi taşır, sınırın dışını uca çeker', () => {
    expect(moveItem(['a', 'b', 'c'], 0, 2)).toEqual(['b', 'c', 'a']);
    expect(moveItem(['a', 'b', 'c'], 2, -5)).toEqual(['c', 'a', 'b']);
    const items = ['a', 'b'];
    expect(moveItem(items, 1, 9)).toBe(items);
    expect(moveItem(items, -1, 0)).toBe(items);
  });

  it('sürükleme ile buton aynı sıraya götürür', () => {
    const dragged = runMachine(frames, [{ type: 'grab', id: 'a' }, { type: 'over', index: 1 }, { type: 'over', index: 2 }, { type: 'drop' }]);
    const moved = runMachine(frames, [{ type: 'move', id: 'a', to: 1 }, { type: 'move', id: 'a', to: 2 }]);
    expect(dragged.order).toEqual(['b', 'c', 'a', 'd']);
    expect(dragged).toEqual(moved);
  });

  it('vazgeçilen sürükleme eski sırayı geri getirir', () => {
    const state = runMachine(frames, [{ type: 'grab', id: 'd' }, { type: 'over', index: 0 }, { type: 'cancel' }]);
    expect(state).toEqual(frames.initial);
  });

  it('sürüklerken ikinci dokunuş ve buton sırayı bozmaz', () => {
    const state = runMachine(frames, [{ type: 'grab', id: 'a' }]);
    expect(frames.reduce(state, { type: 'grab', id: 'b' })).toBe(state);
    expect(frames.reduce(state, { type: 'move', id: 'b', to: 3 })).toBe(state);
  });

  it('denetim her karenin sonucunu verir, taşıyınca sonuç silinir', () => {
    const state = runMachine(frames, [{ type: 'check', answer: ['a', 'c', 'b', 'd'] }]);
    expect(state.result).toEqual({ a: 'correct', b: 'not-yet', c: 'not-yet', d: 'correct' });
    expect(frames.reduce(state, { type: 'move', id: 'c', to: 1 }).result).toBeNull();
  });
});
