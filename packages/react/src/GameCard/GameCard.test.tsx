import { gameCardSizes } from '@tofygo/core';
import { FlashcardsIcon } from '@tofygo/icons';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { GameCard } from './GameCard.tsx';

describe('GameCard', () => {
  it('oyunun adını ve açıklamasını söyler, kart fareyle ve klavyeyle açılır', async () => {
    const onPress = vi.fn();
    const { container, getByRole, onSound } = await render(<GameCard title="Flashcards" description="Turn a card." icon={FlashcardsIcon} onPress={onPress} />);
    const card = getByRole('button', { name: 'Flashcards Turn a card.' });
    await userEvent.click(card);
    await expect.element(card).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onPress).toHaveBeenCalledTimes(2);
    expect(onSound).toHaveBeenCalledWith('tap');
    await expectNoAxeProblems(container);
  });

  it('adres verilince bağlantı olur; geçişi uygulama yapıyorsa sayfa yenilenmez', async () => {
    const onPress = vi.fn();
    const { getByRole } = await render(<GameCard title="Flashcards" href="#/flashcards" onPress={onPress} />);
    const card = getByRole('link', { name: 'Flashcards' });
    await expect.element(card).toHaveAttribute('href', '#/flashcards');
    const before = location.href;
    await userEvent.click(card);
    expect(onPress).toHaveBeenCalledOnce();
    expect(location.href).toBe(before);
  });

  it('çocuk ekranında uygulamanın dışına bağlantı vermez', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = await render(<GameCard title="Flashcards" href="https://example.com" />);
    expect(container.querySelector('a, button')).toBeNull();
    vi.restoreAllMocks();
  });

  it('sırası gelmemiş oyun basılmaz ama ne zaman geleceği okunur', async () => {
    const { container, getByText } = await render(<GameCard title="Spell Sprint" description="Opens on Friday." />);
    expect(container.querySelector('a, button')).toBeNull();
    await expect.element(getByText('Opens on Friday.')).toBeVisible();
    await expectNoAxeProblems(container);
  });

  it('biten oyun yazıyla ve işaretle belli olur, yine oynanır', async () => {
    const onPress = vi.fn();
    const { container, getByRole } = await render(<GameCard title="Flashcards" done onPress={onPress} />);
    expect(container.querySelector('.tg-face-badge')!.textContent).toBe('Done');
    await userEvent.click(getByRole('button', { name: 'Flashcards (Done)' }));
    expect(onPress).toHaveBeenCalledOnce();
    await vi.waitFor(() => expectNoAxeProblems(container));
  });

  it('uzun ad kartı taşırmaz, kart uzar', async () => {
    for (const size of gameCardSizes) {
      const { container, unmount } = await render(
        <div style={{ width: 160 }}>
          <GameCard size={size} title="Match the Words with the Right Pictures" description="Touch a picture, then touch its word." onPress={() => {}} />
        </div>,
      );
      const card = container.querySelector<HTMLElement>('.tg-game-card')!;
      expect(card.offsetWidth).toBeLessThanOrEqual(160);
      const text = card.querySelector('.tg-game-card__text')!.getBoundingClientRect();
      expect(text.bottom).toBeLessThanOrEqual(card.getBoundingClientRect().bottom);
      expect(text.right).toBeLessThanOrEqual(card.getBoundingClientRect().right);
      await unmount();
    }
  });
});
