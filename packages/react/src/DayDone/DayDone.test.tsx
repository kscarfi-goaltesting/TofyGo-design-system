import { enMessages } from '@ds/core';
import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { DayDone } from './DayDone.tsx';

describe('DayDone', () => {
  it('günün bittiğini söyler, tek butonu kapatır', async () => {
    const onClose = vi.fn();
    const screen = await render(<DayDone onClose={onClose} description="Istanbul is in your passport." />);
    await expect.element(screen.getByRole('region', { name: 'That’s all for today!' })).toBeVisible();
    await expect.element(screen.getByRole('heading', { level: 1, name: 'That’s all for today!' })).toBeVisible();
    expect(screen.getByRole('button').elements()).toHaveLength(1);
    await userEvent.keyboard('{Tab}{Enter}');
    expect(onClose).toHaveBeenCalledOnce();
    expect(screen.onSound).toHaveBeenCalledWith('button');
    await expectNoAxeProblems(screen.container);
  });

  it('buton hareketi beklemez: karakter oynarken de kapatır', async () => {
    const onClose = vi.fn();
    const screen = await render(<DayDone onClose={onClose} />);
    await userEvent.click(screen.getByRole('button', { name: enMessages.DayDone.action }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('mola aynı ekranla önerilir, yazılar değiştirilebilir', async () => {
    const screen = await render(<DayDone reason="break" onClose={() => {}} />);
    await expect.element(screen.getByRole('heading', { name: 'Time for a break.' })).toBeVisible();
    await screen.update(<DayDone reason="break" title="Look out of the window." actionLabel="See you" onClose={() => {}} />);
    await expect.element(screen.getByRole('heading', { name: 'Look out of the window.' })).toBeVisible();
    await expect.element(screen.getByRole('button', { name: 'See you' })).toBeVisible();
  });

  it('dar telefonda taşmaz', async () => {
    const screen = await render(
      <div style={{ width: 280 }}>
        <DayDone onClose={() => {}} testID="done" />
      </div>,
    );
    const box = screen.getByTestId('done').element();
    expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  });
});
