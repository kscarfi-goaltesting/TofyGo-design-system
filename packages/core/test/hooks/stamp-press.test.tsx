import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { configure } from 'vitest-browser-react/pure';
import { renderHook } from 'vitest-browser-react';
import { stampMark, timing, useStampPress, type PassportStamp, type StampMark } from '@ds/core';

configure({ reactStrictMode: true });

const stamps: readonly PassportStamp[] = [
  { city: 'istanbul', stamped: true },
  { city: 'london', stamped: true },
  { city: 'new-york', stamped: false },
  { city: 'tokyo', stamped: false },
];

/** Kâğıdın ve damganın ölçüsü, piksel. */
const sheet = { width: 400, height: 500, side: 150 };

describe('useStampPress', () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());
  const start = async (props: { value?: StampMark; reduced?: boolean } = {}) => {
    const onStamp = vi.fn();
    const hook = await renderHook((given: typeof props = {}) => useStampPress({ city: 'new-york', stamps, value: given.value, onStamp, reduced: given.reduced ?? false }), { initialProps: props });
    const wait = (ms: number) => hook.act(() => void vi.advanceTimersByTime(ms));
    return { ...hook, onStamp, wait };
  };

  it('uzun basış daha çok mürekkep bırakır, fazlası taşmaz', async () => {
    const press = async (ms: number) => {
      const { result, act, wait, onStamp, unmount } = await start();
      await act(() => result.current.press());
      expect(result.current.phase).toBe('down');
      await wait(ms);
      await act(() => result.current.release());
      await wait(timing.place);
      expect(result.current.phase).toBe('up');
      await wait(timing.stampAway);
      expect(result.current.phase).toBe('done');
      expect(onStamp).toHaveBeenCalledOnce();
      await unmount();
      return (onStamp.mock.calls[0]![0] as StampMark).ink;
    };
    expect(await press(timing.stampSoak / 2)).toBeCloseTo(0.5, 1);
    expect(await press(timing.stampSoak * 4)).toBe(1);
  });

  it('kısa dokunuş da güzel bir iz bırakır: damga kâğıda değer, sonra kalkar', async () => {
    const { result, act, wait, onStamp } = await start();
    await act(() => result.current.tap());
    expect(result.current.phase).toBe('down');
    await wait(timing.place - 1);
    expect(onStamp).not.toHaveBeenCalled();
    await wait(1);
    expect(onStamp.mock.calls[0]![0]).toMatchObject({ ink: 0 });
    expect(result.current.sheet.find(({ city }) => city === 'new-york')).toMatchObject({ stamped: true });
  });

  it.each(['release', 'tap'] as const)('çizim yetişmeden bırakılan damga basılı kalmaz: %s', async (end) => {
    const { result, act, wait, onStamp } = await start();
    await act(() => {
      const { press, [end]: leave } = result.current;
      press();
      leave();
    });
    await wait(timing.place);
    expect(onStamp).toHaveBeenCalledOnce();
    expect(result.current.phase).toBe('up');
  });

  it('butonla yer ve süre kendiliğinden seçilir', async () => {
    const { result, act, wait, onStamp } = await start();
    await act(() => result.current.auto());
    // Parmak yoktur: bırakma sayılmaz, buton işini bitirir.
    await act(() => result.current.release());
    await wait(timing.stampSoak);
    await wait(0);
    expect(onStamp).toHaveBeenCalledOnce();
    expect((onStamp.mock.calls[0]![0] as StampMark).ink).toBeGreaterThan(0.5);
  });

  it('sayfada baştan bütün yerler vardır, yalnızca bu şehrinki izle bekler; basınca hiçbiri yer değiştirmez', async () => {
    const { result, act, wait } = await start();
    const places = () => result.current.sheet.map(({ city, stamped, mark }) => `${city}${stamped ? ' basılı' : ''}${mark ? ' izli' : ''}`);
    expect(places()).toEqual(['istanbul basılı', 'london basılı', 'new-york izli', 'tokyo']);
    await act(() => result.current.carry({ x: 225, y: 250 }, sheet));
    expect(places()).toEqual(['istanbul basılı', 'london basılı', 'tokyo', 'new-york izli']);
    await act(() => result.current.tap());
    await wait(timing.place);
    expect(places()).toEqual(['istanbul basılı', 'london basılı', 'tokyo', 'new-york basılı izli']);
  });

  it('damga ilk boş yerin ortasında ve altında bekler: üst sıranın yazısına yaklaşmaz', async () => {
    const { result } = await start();
    expect(result.current.place).toEqual({ seat: 2, shift: 0.5, drop: 1 });
  });

  it('basılan iz geri alınmaz: ikinci basış sayılmaz, damga artık taşınmaz', async () => {
    const { result, act, wait, onStamp } = await start();
    await act(() => result.current.tap());
    await wait(timing.place + timing.stampAway);
    const { mark, place } = result.current;
    await act(() => result.current.press());
    await act(() => result.current.carry({ x: 250, y: 300 }, sheet));
    await wait(5000);
    expect(onStamp).toHaveBeenCalledOnce();
    expect(result.current).toMatchObject({ phase: 'done', mark, place });
  });

  it('ok tuşu damgayı boş yerler arasında gezdirir', async () => {
    const { result, act } = await start();
    expect(result.current.place).toMatchObject({ seat: 2 });
    for (let index = 0; index < 3; index++) await act(() => result.current.step([1, 0]));
    expect(result.current.place).toMatchObject({ seat: 3 });
    // Yukarıda iki damga var: üstlerine çıkmaz.
    for (let index = 0; index < 4; index++) await act(() => result.current.step([0, -1]));
    expect(result.current.place).toMatchObject({ seat: 3, drop: 0 });
  });

  it('parmak yana kayınca damga döner, en çok 9 derece', async () => {
    const { result, act } = await start();
    const { turn } = result.current;
    await act(() => result.current.lean(40));
    expect(result.current.turn).toBe(turn);
    await act(() => result.current.press());
    await act(() => result.current.lean(900));
    expect(result.current.turn).toBe(9);
    await act(() => result.current.lean(-900));
    expect(result.current.turn).toBe(-9);
  });

  it('`value` verilince damga basılmış durur', async () => {
    const mark = stampMark({ seat: 3, shift: 0.5, drop: 0.5 }, 2, 4, 1);
    const { result, act, onStamp } = await start({ value: mark });
    expect(result.current).toMatchObject({ phase: 'done', mark });
    expect(result.current.sheet.at(-1)).toMatchObject({ city: 'new-york', seat: 3, stamped: true });
    await act(() => result.current.auto());
    expect(onStamp).not.toHaveBeenCalled();
  });

  it('azaltılmış harekette beklemez: bırakınca iz oradadır', async () => {
    const { result, act, wait } = await start({ reduced: true });
    await act(() => result.current.auto());
    await wait(0);
    await wait(0);
    await wait(0);
    expect(result.current.phase).toBe('done');
  });
});
