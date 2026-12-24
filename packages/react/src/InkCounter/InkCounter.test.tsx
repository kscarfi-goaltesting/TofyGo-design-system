import { resetWarnings } from '@tofygo/core';
import { describe, expect, it, vi } from 'vitest';
import { easeOf } from '../../test/ease.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { InkCounter } from './InkCounter.tsx';

const shown = (container: Element) => container.querySelector('.tg-ink-counter__value')!.textContent;

describe('InkCounter', () => {
  it('sayıyı neyin sayısı olduğuyla okur, ilk değeri duyurmaz', async () => {
    const { container, getByText, getByRole, onSound } = await render(<InkCounter value={1240} />);
    await expect.element(getByText('1,240 ink drops')).toBeInTheDocument();
    expect(shown(container)).toBe('1,240');
    expect(getByRole('status').element().textContent).toBe('');
    expect(onSound).not.toHaveBeenCalled();
    await expectNoAxeProblems(container);
  });

  it('art arda gelen artışı bir kez duyurur', async () => {
    const { getByRole, onSound, update } = await render(<InkCounter value={10} />);
    await update(<InkCounter value={12} />);
    await update(<InkCounter value={15} />);
    await expect.element(getByRole('status')).toHaveTextContent('5 more ink drops. 15 in all.');
    expect(onSound.mock.calls).toEqual([['ink'], ['ink']]);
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

  it('damla token eğrileriyle düşer ve oturur', async () => {
    const { container, update } = await render(<InkCounter value={1} />);
    await update(<InkCounter value={2} />);
    const drop = container.querySelector('.tg-ink-counter__drop')!;
    const fall = drop.getAnimations().find((animation) => (animation as CSSAnimation).animationName === 'tg-ink-counter-drop')!;
    expect((fall.effect as KeyframeEffect).getKeyframes().slice(0, 2).map(({ easing }) => easing)).toEqual([easeOf(drop, 'press'), easeOf(drop, 'settle')]);
  });
});
