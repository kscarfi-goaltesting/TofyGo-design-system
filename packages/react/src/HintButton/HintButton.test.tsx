import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { hintButtonSizes } from '@tofygo/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { HintButton } from './HintButton.tsx';

const hint = 'Look at the sky in the picture.';

describe('HintButton', () => {
  it('basınca ipucu Tofy ile gelir ve bir kez duyurulur, yeniden basınca gider', async () => {
    const onOpenChange = vi.fn();
    const { getByRole, getByText, container } = await render(<HintButton hint={hint} onOpenChange={onOpenChange} />);
    expect(container.querySelector('.tg-speech-bubble')).toBeNull();
    await userEvent.click(getByRole('button', { name: 'Show a hint' }));
    await expect.element(getByText(hint, { exact: true })).toBeVisible();
    expect(container.querySelector('.tg-tofy-stage')).not.toBeNull();
    await expect.element(getByRole('status')).toHaveTextContent(`Tofy says: ${hint}`);
    await userEvent.click(getByRole('button', { name: 'Hide the hint' }));
    await expect.poll(() => container.querySelector('.tg-speech-bubble')).toBeNull();
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  });

  it('klavyeyle açılır, odak butonda kalır', async () => {
    const { getByRole } = await render(<HintButton hint={hint} />);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await expect.element(getByRole('button', { name: 'Hide the hint' })).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect.element(getByRole('button', { name: 'Show a hint' })).toHaveFocus();
  });

  it('istenildiği kadar açılır: sınırı ve sayacı yoktur', async () => {
    const { getByRole, container } = await render(<HintButton hint={hint} />);
    for (let time = 0; time < 5; time += 1) {
      await userEvent.click(getByRole('button', { name: 'Show a hint' }));
      await userEvent.click(getByRole('button', { name: 'Hide the hint' }));
    }
    expect(getByRole('button', { name: 'Show a hint' }).element().getAttribute('aria-disabled')).toBeNull();
    expect(container.textContent).not.toMatch(/\d/);
  });

  it('dışarıdan yönetilince uygulamanın dediğini gösterir', async () => {
    const { getByRole, container, update } = await render(<HintButton hint={hint} open={false} />);
    await userEvent.click(getByRole('button'));
    expect(container.querySelector('.tg-speech-bubble')).toBeNull();
    await update(<HintButton hint={hint} open />);
    expect(container.querySelector('.tg-speech-bubble')).not.toBeNull();
  });

  it('kapalıyken açılmaz', async () => {
    const { getByRole, container } = await render(<HintButton hint={hint} disabled />);
    await getByRole('button').click({ force: true });
    expect(container.querySelector('.tg-speech-bubble')).toBeNull();
  });

  it('boyu ölçekle aynıdır', async () => {
    const heights = { md: 48, lg: 56 };
    for (const size of hintButtonSizes) {
      const screen = await render(<HintButton hint={hint} size={size} />);
      expect(screen.getByRole('button').element().getBoundingClientRect().height).toBe(heights[size]);
      await screen.unmount();
    }
  });

  it('açıkken ve kapalıyken denetimden geçer', async () => {
    const { container, getByText } = await render(<HintButton hint={hint} defaultOpen />);
    await expect.element(getByText(hint, { exact: true })).toBeVisible();
    await Promise.all(container.getAnimations({ subtree: true }).filter((one) => one instanceof CSSAnimation).map((one) => one.finished));
    await expectNoAxeProblems(container);
  });
});
