import { act } from 'react';
import { describe, expect, it } from 'vitest';
import { renderHook } from 'vitest-browser-react';
import { useSpokenPart, type SharedAudio } from '../../src/index.ts';
import { fakeClock } from '../helpers.ts';

const parts = ['um', 'brel', 'la'];
const nothing = () => {};
/** Yavaş çalan 0,8 saniyelik kayıt. Harf sayısına göre parçalar 0,2 sn, 0,6 sn ve sonda biter. */
const audio = (state: Partial<SharedAudio> = {}): SharedAudio => ({ playing: true, loading: false, failed: false, play: nothing, pause: nothing, toggle: nothing, replay: nothing, setRate: nothing, position: 0, duration: 0.8, rate: 0.75, ...state });

async function listen(first: Partial<SharedAudio> = {}, seconds?: readonly number[]) {
  const clock = fakeClock();
  const hook = await renderHook((sound?: SharedAudio) => useSpokenPart(sound!, parts, seconds, clock), { initialProps: audio(first) });
  return {
    clock,
    part: () => hook.result.current,
    hear: (state: Partial<SharedAudio> = {}) => hook.rerender(audio(state)),
    wait: (ms: number) => act(() => clock.advance(ms)),
  };
}

describe('useSpokenPart', () => {
  it('ses çalmıyorken ve süresi bilinmiyorken parça yoktur', async () => {
    const { part, hear } = await listen({ playing: false });
    expect(part()).toBeNull();
    await hear({ duration: null });
    expect(part()).toBeNull();
    await hear();
    expect(part()).toBe(0);
  });

  it('süreler verildiyse kaydın boyu beklenmez', async () => {
    const { part } = await listen({ duration: null, position: 0.3 }, [0.25, 0.25, 0.5]);
    expect(part()).toBe(1);
  });

  it('çalıcı haber vermeden de sırası gelince değişir; yavaş seste sınırlar o kadar geç gelir', async () => {
    const { clock, part, wait } = await listen();
    await wait(200);
    expect(part()).toBe(0);
    await wait(70);
    expect(part()).toBe(1);
    await wait(500);
    expect(part()).toBe(1);
    await wait(40);
    expect(part()).toBe(2);
    expect(clock.pending()).toBe(0);
  });

  it('geç kalan haber parçayı geri almaz, başa saran ses baştan başlar', async () => {
    const { part, hear, wait } = await listen({ position: 0.1 });
    await wait(140);
    expect(part()).toBe(1);
    await hear({ position: 0.19 });
    expect(part()).toBe(1);
    await hear({ position: 0.7 });
    expect(part()).toBe(2);
    await hear({ position: 0 });
    expect(part()).toBe(0);
  });

  it('ses bitince parça kalkar, yeniden çalınca ilkinden başlar', async () => {
    const { clock, part, hear, wait } = await listen();
    await wait(300);
    expect(part()).toBe(1);
    await hear({ playing: false });
    expect(part()).toBeNull();
    expect(clock.pending()).toBe(0);
    await hear();
    expect(part()).toBe(0);
  });
});
