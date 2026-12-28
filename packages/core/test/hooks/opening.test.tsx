import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { configure } from 'vitest-browser-react/pure';
import { renderHook } from 'vitest-browser-react';
import { letterDelays, timing, useOpening } from '@ds/core';

configure({ reactStrictMode: true });

describe('useOpening', () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());
  const open = async (props: { ready?: boolean; reduced?: boolean } = {}) => {
    const onFinish = vi.fn();
    const hook = await renderHook((given: typeof props = {}) => useOpening({ ready: given.ready, reduced: given.reduced ?? false, onFinish }), { initialProps: props });
    return { ...hook, onFinish };
  };

  it('süresi dolunca bir kez biter', async () => {
    const { result, act, onFinish } = await open();
    expect(result.current.phase).toBe('playing');
    await act(() => void vi.advanceTimersByTime(timing.launch - 1));
    expect(onFinish).not.toHaveBeenCalled();
    await act(() => void vi.advanceTimersByTime(1));
    expect(result.current.phase).toBe('ended');
    await act(() => void vi.advanceTimersByTime(5000));
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it('dokununca son kareye geçer ve biter', async () => {
    const { result, act, onFinish } = await open();
    await act(() => result.current.skip());
    expect(onFinish).toHaveBeenCalledTimes(1);
    await act(() => void vi.advanceTimersByTime(timing.launch));
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it('uygulama hazır değilse son karede bekler', async () => {
    const { result, act, rerender, onFinish } = await open({ ready: false });
    await act(() => result.current.skip());
    await act(() => void vi.advanceTimersByTime(timing.launch));
    expect(result.current.phase).toBe('waiting');
    expect(onFinish).not.toHaveBeenCalled();
    await rerender({ ready: true });
    expect(result.current.phase).toBe('ended');
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it('azaltılmış harekette beklemez', async () => {
    const { result, onFinish } = await open({ reduced: true });
    expect(result.current.phase).toBe('ended');
    expect(onFinish).toHaveBeenCalledTimes(1);
  });
});

describe('letterDelays', () => {
  const lands = (count: number, hasEmblem: boolean) => letterDelays(count, hasEmblem).map((delay) => delay + timing.launchLetter);
  it('ilk harf amblemden sonra, son harf sesin son notasında yerine değer', () => {
    expect(lands(6, true)).toEqual([400, 492, 584, 676, 768, 860]);
    expect(lands(5, false)).toEqual([200, 365, 530, 695, 860]);
    expect(lands(1, false)).toEqual([200]);
  });
});
