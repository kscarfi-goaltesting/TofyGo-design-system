import { letterTileSizes } from '@tofygo/core';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { LetterTile } from './LetterTile.tsx';

describe('LetterTile', () => {
  it('harfi ve yerini söyler, basınca harf sesi ister', async () => {
    const onPress = vi.fn();
    const { container, getByRole, onSound } = await render(<LetterTile letter="b" position="2 of 5" onPress={onPress} />);
    await userEvent.click(getByRole('button', { name: 'Letter b, 2 of 5', exact: true }));
    await userEvent.keyboard('{Enter}');
    expect(onPress).toHaveBeenCalledTimes(2);
    expect(onSound).toHaveBeenCalledWith('letter');
    await expectNoAxeProblems(container);
  });

  it('yerine giden harfin yuvası kalır: boyu değişmez, basılmaz, odak kaybolmaz', async () => {
    const onPress = vi.fn();
    const { getByRole, update } = await render(<LetterTile letter="b" onPress={onPress} />);
    const width = (getByRole('button').element() as HTMLElement).offsetWidth;
    await userEvent.tab();
    await update(<LetterTile letter="b" status="placed" onPress={onPress} />);
    const button = getByRole('button', { name: 'Letter b, in the word' });
    await expect.element(button).toHaveFocus();
    expect((button.element() as HTMLElement).offsetWidth).toBe(width);
    expect(button.element().textContent).toBe('');
    await userEvent.keyboard('{Enter}');
    expect(onPress).not.toHaveBeenCalled();
  });

  it('doğru harf ve kapalı harf basılmaz, henüz doğru olmayan basılır', async () => {
    const onPress = vi.fn();
    const { container, getByRole, update } = await render(<LetterTile letter="b" status="correct" onPress={onPress} />);
    await userEvent.click(getByRole('button', { name: 'Letter b, in place' }), { force: true });
    await update(<LetterTile letter="b" status="disabled" onPress={onPress} />);
    await userEvent.click(getByRole('button', { name: 'Letter b' }), { force: true });
    expect(onPress).not.toHaveBeenCalled();
    await update(<LetterTile letter="b" status="not-yet" onPress={onPress} />);
    await userEvent.click(getByRole('button', { name: 'Letter b, not yet' }));
    expect(onPress).toHaveBeenCalledOnce();
    await vi.waitFor(() => expectNoAxeProblems(container));
  });

  it('basılmayan harf yalnızca okunur', async () => {
    const { container, getByRole } = await render(<LetterTile letter="b" />);
    await expect.element(getByRole('img', { name: 'Letter b' })).toBeVisible();
    expect(container.querySelector('button')).toBeNull();
  });

  it('her boy en az 48 px’lik alandan basılır', async () => {
    for (const size of letterTileSizes) {
      const { getByRole, unmount } = await render(<LetterTile letter="b" size={size} onPress={() => {}} />);
      const { width, height } = touchSize(getByRole('button').element() as HTMLElement);
      expect(Math.min(width, height)).toBeGreaterThanOrEqual(48);
      await unmount();
    }
  });
});
