import { describe, expect, it, vi } from 'vitest';
import { renderHook } from 'vitest-browser-react';
import { configure } from 'vitest-browser-react/pure';
import {
  createToastQueue,
  gateQuestion,
  useCarousel,
  useControllableState,
  useDisclosure,
  useFileUpload,
  useHiddenObjects,
  useMatchPairs,
  useMemoryGame,
  useNumberInput,
  usePagination,
  useParentGate,
  usePinInput,
  usePresence,
  useReorder,
  useSelection,
  useSpell,
  useStepper,
  useTagInput,
  useToastQueue,
  useTypeahead,
  type UploadEntry,
  resetWarnings,
  useHighest,
  useTypedValue,
} from '../../src/logic/index.ts';
import { timing } from '../../src/logic/timing.ts';
import { fakeClock, fixedRandom } from '../helpers.ts';

configure({ reactStrictMode: true });

describe('kontrollü ve kontrolsüz değer', () => {
  it('kontrolsüzken kendi tutar, kontrollüyken yalnızca haber verir', async () => {
    const onChange = vi.fn();
    const free = await renderHook(() => useControllableState({ defaultValue: 1, onChange }));
    await free.act(() => free.result.current[1](2));
    await free.act(() => free.result.current[1](2));
    expect(free.result.current[0]).toBe(2);
    expect(onChange.mock.calls).toEqual([[2]]);

    const held = await renderHook(() => useControllableState({ value: 1, defaultValue: 0, onChange }));
    await held.act(() => held.result.current[1](5));
    expect(held.result.current[0]).toBe(1);
    expect(onChange).toHaveBeenLastCalledWith(5);
  });

  it('açılır parça', async () => {
    const onOpenChange = vi.fn();
    const { result, act } = await renderHook(() => useDisclosure({ onOpenChange }));
    await act(() => result.current.toggle());
    await act(() => result.current.open());
    await act(() => result.current.close());
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  });

  it('kapanan katman çıkış hareketi boyunca durur, yeniden açılırsa kalır', async () => {
    const clock = fakeClock();
    const { result, rerender, act } = await renderHook((open?: boolean) => usePresence(open ?? false, 180, clock), { initialProps: true });
    await rerender(false);
    expect(result.current).toMatchObject({ phase: 'closing', isMounted: true });
    await act(() => clock.advance(100));
    await rerender(true);
    await act(() => clock.advance(1000));
    expect(result.current.phase).toBe('open');
    await rerender(false);
    await act(() => clock.advance(180));
    expect(result.current).toMatchObject({ phase: 'closed', isMounted: false });
  });

  it('seçim', async () => {
    const { result, act } = await renderHook(() => useSelection({ mode: 'multiple', defaultSelected: ['a'] }));
    await act(() => result.current.toggle('b'));
    expect(result.current.selected).toEqual(['a', 'b']);
    expect(result.current.extent(['a', 'b', 'c'])).toBe('some');
    await act(() => result.current.toggleAll(['a', 'b', 'c']));
    expect(result.current.extent(['a', 'b', 'c'])).toBe('all');
    await act(() => result.current.clear());
    expect(result.current.isSelected('a')).toBe(false);
  });
});

describe('gezinme', () => {
  it('kaydırmalı dizi sınırda durur; kap daralınca konum içeride kalır', async () => {
    const { result, rerender, act } = await renderHook((perView?: number) => useCarousel({ count: 5, perView: perView ?? 1 }), { initialProps: 1 });
    await act(() => result.current.go(4));
    await act(() => result.current.next());
    expect(result.current).toMatchObject({ index: 4, canNext: false });
    await rerender(3);
    expect(result.current).toMatchObject({ index: 2, last: 2, canNext: false, canPrevious: true });
  });

  it('sayfalar', async () => {
    const onPageChange = vi.fn();
    const { result, act } = await renderHook(() => usePagination({ pageCount: 12, defaultPage: 11, onPageChange }));
    await act(() => result.current.next());
    await act(() => result.current.next());
    expect(result.current).toMatchObject({ page: 12, canNext: false });
    expect(onPageChange.mock.calls).toEqual([[12]]);
  });

  it('adımlar bitince bir kez haber verir', async () => {
    const onDone = vi.fn();
    const { result, act } = await renderHook(() => useStepper({ count: 2, onDone }));
    await act(() => result.current.next());
    await act(() => result.current.previous());
    await act(() => result.current.next());
    await act(() => result.current.next());
    await act(() => result.current.next());
    expect(result.current).toMatchObject({ step: 2, isDone: true });
    expect(onDone).toHaveBeenCalledTimes(1);
  });
});

describe('form alanları', () => {
  it('sayı alanı yazarken karışmaz, çıkınca sınıra ve adıma çeker', async () => {
    const onChange = vi.fn();
    const { result, act } = await renderHook(() => useNumberInput({ defaultValue: 20, min: 5, max: 60, step: 5, locale: 'tr', onChange }));
    await act(() => result.current.write('9'));
    expect(result.current).toMatchObject({ text: '9', value: 20 });
    await act(() => result.current.write('99'));
    await act(() => result.current.commit());
    expect(result.current).toMatchObject({ text: '60', value: 60, canIncrease: false });
    await act(() => result.current.decrease());
    expect(result.current.value).toBe(55);
    await act(() => result.current.write('abc'));
    await act(() => result.current.commit());
    expect(result.current.text).toBe('55');
    await act(() => result.current.write(''));
    await act(() => result.current.commit());
    expect(result.current.value).toBeNull();
    expect(onChange.mock.calls.flat()).toEqual([60, 55, null]);
  });

  it('kod dolunca bir kez haber verir', async () => {
    const onComplete = vi.fn();
    const { result, act } = await renderHook(() => usePinInput({ length: 4, onComplete }));
    await act(() => result.current.write('12'));
    expect(result.current).toMatchObject({ active: 2, isComplete: false });
    await act(() => result.current.write('12-34'));
    await act(() => result.current.write('12345'));
    expect(onComplete.mock.calls).toEqual([['1234']]);
    expect(result.current.active).toBe(3);
  });

  it('etiketler', async () => {
    const onChange = vi.fn();
    const { result, act } = await renderHook(() => useTagInput({ onChange, max: 2 }));
    await act(() => result.current.write('cat,'));
    await act(() => result.current.write('dog'));
    await act(() => result.current.add());
    expect(result.current).toMatchObject({ tags: ['cat', 'dog'], text: '', isFull: true });
    await act(() => result.current.back());
    expect(result.current.news).toEqual({ type: 'removed', tags: ['dog'] });
    expect(onChange).toHaveBeenCalledTimes(3);
  });

  it('dosya yükleme başlar, yarıda kalır, yeniden denenir, kaldırılır', async () => {
    const onUpload = vi.fn<(entry: UploadEntry) => void>();
    const onRemove = vi.fn();
    const { result, act } = await renderHook(() => useFileUpload({ onUpload, onRemove }));
    await act(() => result.current.add([{ name: 'a.pdf' }, { name: 'b.pdf' }]));
    expect(onUpload.mock.calls.map(([entry]) => entry.id)).toEqual(['file-1', 'file-2']);
    await act(() => result.current.stop('file-1', 'Try again.'));
    await act(() => result.current.retry('file-1'));
    expect(onUpload).toHaveBeenCalledTimes(3);
    await act(() => {
      result.current.done('file-1');
      result.current.remove('file-2');
    });
    expect(result.current).toMatchObject({ isBusy: false, items: [{ id: 'file-1', state: 'done' }] });
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it('yazarak seçme', async () => {
    const clock = fakeClock();
    const { result } = await renderHook(() => useTypeahead({ labels: ['Isparta', 'İstanbul', 'İzmir'], clock }));
    expect(result.current('i', -1)).toBe(1);
    expect(result.current('z', 1)).toBe(2);
    clock.advance(1500);
    expect(result.current('i', 2)).toBe(1);
  });

  it('sıfırlanınca ilk değer, yarım kalan yazı silinmiş olarak gelir', async () => {
    const onChange = vi.fn();
    const number = await renderHook(() => useNumberInput({ defaultValue: 20, onChange }));
    await number.act(() => number.result.current.write('45'));
    await number.act(() => number.result.current.commit());
    await number.act(() => number.result.current.write('4'));
    await number.act(() => number.result.current.reset());
    expect(number.result.current).toMatchObject({ text: '20', value: 20 });
    expect(onChange.mock.calls.flat()).toEqual([45, 20]);

    const typed = await renderHook(() => useTypedValue({ defaultValue: null, read: (text) => (text === 'ok' ? text : null), write: String, refuse: () => undefined, invalid: 'Write ok', wrong: 'not-yet', say: () => {} }));
    await typed.act(() => typed.result.current.type('no'));
    await typed.act(() => typed.result.current.commit());
    // Cümle ekrana sonra çıkabilir; formu durduran bilgi beklemez.
    expect(typed.result.current).toMatchObject({ text: 'no', problem: 'Write ok' });
    expect(typed.result.current.result({}).message).toBeUndefined();
    await typed.act(() => typed.result.current.reset());
    expect(typed.result.current).toMatchObject({ text: '', problem: undefined });
  });

  it('dışarıdan yönetilen değer sıfırlanınca ilk değerini uygulamadan ister', async () => {
    const onChange = vi.fn();
    const { result, rerender, act } = await renderHook((value?: string) => useControllableState({ value: value ?? 'a', defaultValue: '', onChange }), { initialProps: 'a' });
    await rerender('b');
    await act(() => result.current[2]());
    expect(onChange).toHaveBeenLastCalledWith('a');
    expect(result.current[0]).toBe('b');
  });
});

describe('oyunlar', () => {
  const cards = ['cat', 'dog'].flatMap((pairId) => ['a', 'b'].map((side) => ({ id: `${pairId}-${side}`, pairId })));

  it('hafıza: tutmayan çift kapanır, beklemeyen çocuğun açtığı kart açık kalır', async () => {
    const clock = fakeClock();
    const onMatch = vi.fn();
    const onDone = vi.fn();
    const { result, act } = await renderHook(() => useMemoryGame({ cards, onMatch, onDone, clock }));
    const status = () => cards.map((card) => result.current.status(card)[0]).join('');
    await act(() => result.current.flip('cat-a'));
    await act(() => result.current.flip('dog-a'));
    await act(() => clock.advance(1200));
    expect(status()).toBe('hhhh');
    await act(() => result.current.flip('cat-a'));
    await act(() => result.current.flip('dog-a'));
    await act(() => clock.advance(600));
    await act(() => result.current.flip('dog-b'));
    await act(() => clock.advance(5000));
    expect(status()).toBe('hhhf');
    await act(() => result.current.flip('dog-a'));
    await act(() => result.current.flip('cat-a'));
    await act(() => result.current.flip('cat-b'));
    // Son kart daha dönerken oyun bitmez: sonuç onun önüne geçmez.
    expect(onMatch).not.toHaveBeenCalled();
    expect(result.current.done).toBe(false);
    await act(() => clock.advance(timing.memoryTurn));
    expect(onMatch.mock.calls).toEqual([['dog'], ['cat']]);
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(result.current.done).toBe(true);
  });

  it('eşleme: her sonuç bir kez bildirilir', async () => {
    const left = [{ id: 'l1', pairId: 'cat' }];
    const right = [
      { id: 'r1', pairId: 'cat' },
      { id: 'r2', pairId: 'dog' },
    ];
    const onMatch = vi.fn();
    const onNotYet = vi.fn();
    const onDone = vi.fn();
    const { result, act } = await renderHook(() => useMatchPairs({ left, right, onMatch, onNotYet, onDone }));
    await act(() => result.current.select('left', 'l1'));
    await act(() => result.current.select('right', 'r2'));
    await act(() => result.current.settle());
    await act(() => result.current.join('l1', 'r1'));
    expect(onNotYet.mock.calls).toEqual([['l1', 'r2']]);
    expect(onMatch.mock.calls).toEqual([['cat']]);
    expect(onDone.mock.calls).toEqual([[2]]);
  });

  it('harf dizme: her denemeyi bir kez bildirir', async () => {
    const letters = ['c', 'a', 't', 'x'].map((letter) => ({ id: letter, letter }));
    const onCorrect = vi.fn();
    const onNotYet = vi.fn();
    const { result, act } = await renderHook(() => useSpell({ word: 'cat', letters, onCorrect, onNotYet }));
    await act(() => {
      for (const letter of 'cxt') result.current.type(letter);
    });
    expect(onNotYet.mock.calls).toEqual([[1]]);
    await act(() => result.current.settle());
    expect(result.current.letterAt(0)?.letter).toBe('c');
    expect(result.current.isPlaced('x')).toBe(false);
    await act(() => result.current.place('a'));
    expect(onCorrect.mock.calls).toEqual([[2]]);
    expect(result.current.isDone).toBe(true);
  });

  it('gizli nesne ve sıralama', async () => {
    const onFound = vi.fn();
    const onDone = vi.fn();
    const search = await renderHook(() => useHiddenObjects({ ids: ['key', 'hat'], onFound, onDone }));
    await search.act(() => search.result.current.hint());
    expect(search.result.current.status('key')).toBe('hint');
    await search.act(() => search.result.current.tap('key'));
    await search.act(() => search.result.current.tap('key'));
    await search.act(() => search.result.current.tap('hat'));
    expect(onFound.mock.calls).toEqual([['key'], ['hat']]);
    expect(onDone).toHaveBeenCalledTimes(1);

    const onOrder = vi.fn();
    const order = await renderHook(() => useReorder({ ids: ['a', 'b', 'c'], onOrder }));
    await order.act(() => order.result.current.grab('a'));
    await order.act(() => order.result.current.over(2));
    expect(onOrder).not.toHaveBeenCalled();
    await order.act(() => order.result.current.drop());
    await order.act(() => order.result.current.moveBy('a', -1));
    expect(onOrder.mock.calls).toEqual([[['b', 'c', 'a']], [['b', 'a', 'c']]]);
    await order.act(() => order.result.current.check(['b', 'a', 'c']));
    expect(order.result.current.isCorrect).toBe(true);
    expect(order.result.current.canMove('b', -1)).toBe(false);
  });
});

describe('ebeveyn kapısı ve haberler', () => {
  it('soru çizimler arasında değişmez, geçiş bir kez bildirilir', async () => {
    const onPass = vi.fn();
    const createQuestion = vi.fn(() => gateQuestion(fixedRandom(0)));
    const { result, rerender, act } = await renderHook(() => useParentGate({ onPass, createQuestion }));
    const { question } = result.current;
    await rerender();
    expect(result.current.question).toBe(question);
    await act(() => result.current.write('99'));
    await act(() => result.current.submit());
    expect(result.current).toMatchObject({ phase: 'not-yet', input: '' });
    await act(() => {
      result.current.digit(3);
      result.current.digit(6);
      result.current.submit();
    });
    expect(result.current.phase).toBe('passed');
    expect(onPass).toHaveBeenCalledTimes(1);
  });

  it('haber sırası bileşeni günceller', async () => {
    const clock = fakeClock();
    const queue = createToastQueue<string>({ clock });
    const { result, act } = await renderHook(() => useToastQueue(queue));
    await act(() => queue.show('bir'));
    expect(result.current.current?.content).toBe('bir');
    await act(() => clock.advance(6000));
    expect(result.current.current).toBeNull();
  });
});

describe('geliştirici uyarıları', () => {
  const heard = async (check: () => Promise<void>) => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await check();
    const said = warn.mock.calls.map(([text]) => String(text));
    warn.mockRestore();
    return said;
  };

  it('`onChange` olmadan verilen değer değiştirilmek istenince uyarır; okumak uyarmaz', async () => {
    const said = await heard(async () => {
      const { result, act } = await renderHook(() => useControllableState({ value: 'a', defaultValue: '' }));
      expect(console.warn).not.toHaveBeenCalled();
      await act(() => result.current[1]('b'));
      expect(result.current[0]).toBe('a');
    });
    expect(said).toHaveLength(1);
    expect(said[0]).toContain('onChange');
  });

  it('değer sonradan verilir ya da geri alınırsa uyarır', async () => {
    const said = await heard(async () => {
      const { rerender } = await renderHook((value?: string) => useControllableState({ value, defaultValue: '', onChange: () => {} }));
      expect(console.warn).not.toHaveBeenCalled();
      await rerender('a');
    });
    expect(said).toHaveLength(1);
  });

  it('en yüksek değer geçersiz sayıyla bozulmaz, sonsuz çizime girmez', async () => {
    const { result, rerender } = await renderHook((value?: number) => useHighest(value ?? 0, { name: 'Test' }), { initialProps: Number.NaN });
    expect(result.current).toBe(0);
    await rerender(5);
    await rerender(Number.NaN);
    expect(result.current).toBe(5);
    await rerender(Infinity);
    expect(result.current).toBe(5);
  });
});
