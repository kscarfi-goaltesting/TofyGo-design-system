import { userEvent } from 'vitest/browser';
import { taskStarsSizes } from '@ds/core';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { TaskStars } from './TaskStars.tsx';

describe('TaskStars', () => {
  it('kazanılan yıldızı söyler, boş yıldızı eksik diye adlandırmaz', async () => {
    const { container, getByRole, update } = await render(<TaskStars value={3} />);
    await expect.element(getByRole('img', { name: '3 stars', exact: true })).toBeVisible();
    expect(container.querySelectorAll('.ds-task-stars__star')).toHaveLength(4);
    expect(container.querySelectorAll('.ds-task-stars__full')).toHaveLength(3);
    await update(<TaskStars value={1} />);
    await expect.element(getByRole('img', { name: '1 star', exact: true })).toBeVisible();
    await expectNoAxeProblems(container);
  });

  it('yıldızlar oturunca hareket biter', async () => {
    const { container } = await render(<TaskStars value={4} animated />);
    expect(container.querySelector('[data-playing="settle"]')).not.toBeNull();
    await expect.poll(() => container.querySelector('[data-playing]')).toBeNull();
  });

  it.each(['auto', 'reduce'] as const)('son yıldızın hareketi de yarıda kesilmez (%s)', async (motion) => {
    const { container } = await render(<TaskStars value={2} animated />, { motion });
    const cut: string[] = [];
    container.addEventListener('animationcancel', ({ animationName }) => cut.push(animationName));
    await expect.poll(() => container.querySelector('[data-playing]')).toBeNull();
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(cut).toEqual([]);
  });

  it('dokunuş yıldızları hemen oturtur', async () => {
    const { container } = await render(<TaskStars value={4} animated />);
    await userEvent.click(document.body);
    expect(container.querySelector('[data-playing]')).toBeNull();
    for (const star of container.querySelectorAll('.ds-task-stars__full')) expect(getComputedStyle(star).opacity).toBe('1');
  });

  it('azaltılmış harekette yıldızlar birlikte belirir', async () => {
    const { container } = await render(<TaskStars value={4} animated />, { motion: 'reduce' });
    const delays = [...container.querySelectorAll('.ds-task-stars__full')].map((star) => getComputedStyle(star).animationDelay);
    expect(new Set(delays).size).toBe(1);
  });

  it('boyları ölçekle aynıdır', async () => {
    const { container } = await render(taskStarsSizes.map((size) => <TaskStars key={size} size={size} value={2} />));
    expect([...container.querySelectorAll('.ds-task-stars')].map((row) => row.querySelector('svg')!.getBoundingClientRect().width)).toEqual([24, 32, 56]);
  });
});
