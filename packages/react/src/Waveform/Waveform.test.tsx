import { act } from 'react';
import { createStore, waveformSizes } from '@tofygo/core';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Waveform } from './Waveform.tsx';

const bars = (container: Element) => [...container.querySelectorAll('.tg-waveform__bar')];
/** Uzayan gövdenin ekrandaki oranı. Hareket bitene kadar beklenir. */
const grown = async (container: Element) => {
  await Promise.allSettled(document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations === 1).map((a) => a.finished));
  return [...container.querySelectorAll('.tg-waveform__body')].map((body) => new DOMMatrix(getComputedStyle(body).transform).d);
};

describe('Waveform', () => {
  it('süstür: ekran okuyucu görmez', async () => {
    const { container } = await render(<Waveform testID="wave" />);
    expect(container.querySelector('[data-testid="wave"]')!.getAttribute('aria-hidden')).toBe('true');
    await expectNoAxeProblems(container);
  });

  it('sessizlikte noktaya iner, ses yükseldikçe uzar', async () => {
    const { container, update } = await render(<Waveform state="listening" level={0} />);
    expect(Math.max(...(await grown(container)))).toBeCloseTo(0);
    await update(<Waveform state="listening" level={0.4} />);
    const half = await grown(container);
    await update(<Waveform state="listening" level={1} />);
    const full = await grown(container);
    expect(Math.max(...half)).toBeLessThan(1);
    expect(Math.min(...half)).toBeGreaterThan(0);
    expect(full.every((share) => share === 1)).toBe(true);
  });

  it('ses deposu değişince bileşen yenilenmeden uzar', async () => {
    const level = createStore(0);
    let draws = 0;
    const Watched = () => {
      draws += 1;
      return <Waveform state="listening" level={level} />;
    };
    const { container } = await render(<Watched />);
    const before = draws;
    act(() => level.set(1));
    expect(Math.min(...(await grown(container)))).toBe(1);
    expect(draws).toBe(before);
  });

  it('çalınan kısım dolu, kalanı boş görünür', async () => {
    const { container } = await render(<Waveform progress={0.5} />);
    const empty = bars(container).map((bar) => bar.hasAttribute('data-empty'));
    expect(empty).toEqual([false, false, false, false, false, true, true, true, true]);
  });

  it('azaltılmış harekette sabit durur, sesi de izlemez', async () => {
    const { container, update } = await render(<Waveform state="listening" level={0.1} />, { motion: 'reduce' });
    expect((await grown(container)).every((share) => share === 1)).toBe(true);
    await update(<Waveform state="playing" />);
    expect(document.getAnimations().filter((a) => Number(a.effect?.getComputedTiming().duration) > 0)).toEqual([]);
  });

  it('iki boy: 32 ve 56 px, çubuk uzasa da kutu değişmez', async () => {
    const { container } = await render(waveformSizes.map((size) => <Waveform key={size} size={size} />));
    expect([...container.querySelectorAll('.tg-waveform')].map((wave) => wave.getBoundingClientRect().height)).toEqual([32, 56]);
  });
});
