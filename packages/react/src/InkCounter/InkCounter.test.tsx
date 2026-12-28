import { resetWarnings } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { describe, expect, it, vi } from 'vitest';
import { curveSets, easeOf, expectSameMotion } from '../../test/ease.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { InkCounter } from './InkCounter.tsx';

const shown = (container: Element) => container.querySelector('.ds-ink-counter__value')!.textContent;

describe('InkCounter', () => {
  it('sayıyı neyin sayısı olduğuyla okur, ilk değeri duyurmaz', async () => {
    const { container, getByText, getByRole, play } = await render(<InkCounter value={1240} />);
    await expect.element(getByText('1,240 ink drops')).toBeInTheDocument();
    expect(shown(container)).toBe('1,240');
    expect(getByRole('status').element().textContent).toBe('');
    expect(play).not.toHaveBeenCalled();
    await expectNoAxeProblems(container);
  });

  it('art arda gelen artışı bir kez duyurur', async () => {
    const { getByRole, play, update } = await render(<InkCounter value={10} />);
    await update(<InkCounter value={12} />);
    await update(<InkCounter value={15} />);
    await expect.element(getByRole('status')).toHaveTextContent('5 more ink drops. 15 in all.');
    expect(play.mock.calls).toEqual([['ink'], ['ink']]);
  });

  it('eski sayı yenisi gelirken söner: sayaç hiç boş kalmaz, yer değiştirmez', async () => {
    const { container, update } = await render(<InkCounter value={10} />);
    expect(container.querySelector('[data-last]')).toBeNull();
    await update(<InkCounter value={12} />);
    const [fresh, last] = container.querySelectorAll<HTMLElement>('.ds-ink-counter__shown');
    expect([fresh!.textContent, last!.textContent]).toEqual(['12', '10']);
    // Hareketin başında yalnızca eskisi, sonunda yalnızca yenisi görünür.
    const [value, leaving] = [fresh!.querySelector('.ds-ink-counter__value')!, last!];
    const seen = (time: number) => {
      for (const motion of container.getAnimations({ subtree: true })) {
        motion.pause();
        motion.currentTime = time;
      }
      return [value, leaving].map((part) => Number(getComputedStyle(part).opacity));
    };
    expect(seen(0)).toEqual([0, 1]);
    expect(seen(600)).toEqual([1, 0]);
    expect(last!.getBoundingClientRect().left).toBe(fresh!.getBoundingClientRect().left);
    expect(container.querySelector('.ds-ink-counter')!.getBoundingClientRect().width).toBe(fresh!.getBoundingClientRect().width);
    await update(<InkCounter value={15} />);
    expect([...container.querySelectorAll('.ds-ink-counter__value')].map((part) => part.textContent)).toEqual(['15', '12']);
  });

  it('azalmaz', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container, update } = await render(<InkCounter value={12} />);
    await update(<InkCounter value={3} />);
    expect(shown(container)).toBe('12');
    expect(warn).toHaveBeenCalledOnce();
    warn.mockRestore();
  });

  it('Türkçe ekranda sayı Türkçe yazılır', async () => {
    const { container } = await render(<InkCounter value={1240} />, { locale: 'tr' });
    expect(shown(container)).toBe('1.240');
  });

  it.each(curveSets)('damla %s düşer ve oturur, iki hareketi tek hareket gibi görünür', async (_, style) => {
    const counter = (value: number) => (
      <div style={style}>
        <InkCounter value={value} />
      </div>
    );
    const { container, update } = await render(counter(1));
    await update(counter(2));
    const drop = container.querySelector('.ds-ink-counter__drop')!;
    const { motion, offset, scale } = getTokens();
    expectSameMotion(
      drop,
      [
        { transform: `translateY(${-offset.enter}px) scale(${scale.lifted}, ${scale.lifted})`, easing: easeOf(drop, 'press') },
        { offset: 0.4, transform: `translateY(0) scale(${scale.lifted}, ${scale.rest})`, easing: easeOf(drop, 'settle') },
        { transform: 'translateY(0) scale(1, 1)' },
      ],
      { duration: motion.icon.duration },
      [0, 60, 120, 160, 200, 270, 340, 420],
    );
  });
});
