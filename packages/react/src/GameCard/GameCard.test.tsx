import { gameCardSizes } from '@ds/core';
import { FlashcardsIcon } from '@ds/icons';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { GameCard } from './GameCard.tsx';

describe('GameCard', () => {
  it('oyunun adını ve açıklamasını söyler, kart fareyle ve klavyeyle açılır', async () => {
    const onPress = vi.fn();
    const { container, getByRole, play } = await render(<GameCard title="Flashcards" description="Turn a card." icon={FlashcardsIcon} onPress={onPress} />);
    const card = getByRole('button', { name: 'Flashcards Turn a card.' });
    await userEvent.click(card);
    await expect.element(card).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onPress).toHaveBeenCalledTimes(2);
    expect(play).toHaveBeenCalledWith('tap');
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
    expect(container.querySelector('.ds-face-badge')!.textContent).toBe('Done');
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
      const card = container.querySelector<HTMLElement>('.ds-game-card')!;
      expect(card.offsetWidth).toBeLessThanOrEqual(160);
      const text = card.querySelector('.ds-game-card__text')!.getBoundingClientRect();
      expect(text.bottom).toBeLessThanOrEqual(card.getBoundingClientRect().bottom);
      expect(text.right).toBeLessThanOrEqual(card.getBoundingClientRect().right);
      await unmount();
    }
  });

  it('büyük yazıda tek sütuna inen ızgaranın gözünü doldurur', async () => {
    document.documentElement.style.fontSize = '200%';
    const { container } = await render(
      <div style={{ width: 342 }}>
        <Grid itemWidth="xs">
          <GameCard title="Flashcards" onPress={() => {}} />
          <GameCard title="Memory Game" onPress={() => {}} />
        </Grid>
      </div>,
    );
    const widths = [...container.querySelectorAll('.ds-game-card')].map((card) => card.getBoundingClientRect().width);
    document.documentElement.style.fontSize = '';
    expect(widths).toEqual([342, 342]);
  });

  it('ikon markanın damga biçiminde durur, hiçbir genişlikte yazıya değmez; kartta amblem yoktur', async () => {
    const titles = [
      ['Flashcards', 'Turn a card.'],
      ['Match the Words with the Right Pictures', 'Touch a picture, then touch its word.'],
    ] as const;
    for (const size of gameCardSizes)
      for (const width of [142, 163, 342])
        for (const [title, description] of titles) {
          const { container, unmount } = await render(
            <div style={{ width }}>
              <GameCard size={size} title={title} description={description} icon={FlashcardsIcon} done onPress={() => {}} />
            </div>,
          );
          expect(container.querySelector('.ds-emblem')).toBeNull();
          const tile = container.querySelector('.ds-stamp-shape')!.getBoundingClientRect();
          const hits = [...container.querySelectorAll('.ds-game-card__title, .ds-game-card__description')].filter((text) => {
            const range = document.createRange();
            range.selectNodeContents(text);
            return [...range.getClientRects()].some((line) => line.left < tile.right && tile.left < line.right && line.top < tile.bottom && tile.top < line.bottom);
          });
          expect({ size, width, title, hits: hits.length }).toEqual({ size, width, title, hits: 0 });
          await unmount();
        }
  });

  it('geniş kartta ikon, çizimin durduğu eksende ortalanır', async () => {
    const { container } = await render(
      <div style={{ width: 342 }}>
        <GameCard title="Match" size="lg" word="camera" onPress={() => {}} />
        <GameCard title="Match" size="lg" icon={FlashcardsIcon} />
      </div>,
    );
    const middle = (selector: string) => {
      const { left, width } = container.querySelector(selector)!.getBoundingClientRect();
      return left + width / 2;
    };
    await vi.waitFor(() => expect(middle('.ds-game-card__tile')).toBeCloseTo(middle('.ds-game-card__drawing'), 0));
  });

  it('işaret sağ üst köşededir; kart darsa ya da yazı büyükse yalnızca ikonu kalır', async () => {
    const { container } = await render(
      <div style={{ width: 163 }}>
        <GameCard title="Flashcards" done onPress={() => {}} />
      </div>,
    );
    const card = container.querySelector('.ds-game-card')!;
    const pill = card.querySelector('.ds-face-badge__pill')!;
    const word = card.querySelector('.ds-face-badge__word')!;
    const inside = () => {
      const [outer, mark] = [card.getBoundingClientRect(), pill.getBoundingClientRect()];
      expect(mark.left).toBeGreaterThan(outer.left);
      expect(mark.right - outer.right).toBeCloseTo(4, 0);
      expect(mark.top).toBeLessThan(outer.top);
    };
    await vi.waitFor(inside);
    expect(getComputedStyle(word).display).not.toBe('none');
    document.documentElement.style.fontSize = '200%';
    await vi.waitFor(inside);
    expect(getComputedStyle(word).display).toBe('none');
    document.documentElement.style.fontSize = '';
  });
});
