import { memoryTileSizes, trMessages } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { MemoryTile, type MemoryTileProps } from './MemoryTile.tsx';

const tile = (props: Partial<MemoryTileProps>) => <MemoryTile text="key" word="key" position={{ value: 3, total: 8 }} status="hidden" onPress={() => {}} {...props} />;
/** Duyuru: butonun yanındaki durum bölgesi. */
const said = (container: Element) => container.querySelector('[role=status]')!.textContent;

describe('MemoryTile', () => {
  it('kapalı taş kelimesini söylemez, yalnızca yerini söyler', async () => {
    const { container, getByRole } = await render(tile({}));
    await expect.element(getByRole('button', { name: 'Card 3 of 8, closed', exact: true })).toBeVisible();
    expect(container.querySelector('.ds-word-face')!.closest('[aria-hidden]')).not.toBeNull();
    await expectNoAxeProblems(container);
  });

  it('dokununca ve klavyeyle açılmak ister', async () => {
    const onPress = vi.fn();
    const { getByRole, play } = await render(tile({ onPress }));
    await userEvent.click(getByRole('button'));
    await userEvent.keyboard('{Enter}');
    expect(onPress).toHaveBeenCalledTimes(2);
    expect(play).toHaveBeenCalledWith('card-flip');
  });

  it('açılınca kelimeyi söyler, açık taş yeniden basılmaz ama odağı bırakmaz', async () => {
    const onPress = vi.fn();
    const { container, getByRole, update } = await render(tile({ onPress }));
    await userEvent.tab();
    await update(tile({ onPress, status: 'flipped' }));
    const button = getByRole('button', { name: 'key, Card 3 of 8' });
    await expect.element(button).toHaveFocus();
    await expect.element(button).toHaveAttribute('aria-disabled', 'true');
    await vi.waitFor(() => expect(said(container)).toBe('key'));
    await userEvent.keyboard('{Enter}');
    expect(onPress).not.toHaveBeenCalled();
  });

  it('dönerken ekrana dokununca taş son hâline geçer', async () => {
    const { container, update } = await render(tile({}));
    await update(tile({ status: 'flipped' }));
    const flip = container.querySelector('.ds-flip')!;
    expect(flip.hasAttribute('data-turning')).toBe(true);
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await vi.waitFor(() => expect(flip.hasAttribute('data-turning')).toBe(false));
    expect(flip.getAnimations({ subtree: true }).filter((a) => a.playState === 'running' && (a as CSSTransition).transitionProperty === 'transform')).toEqual([]);
  });

  it('eşleşen çift yeşile döner, işaret alır, sesi ve duyurusu bir kez gelir', async () => {
    const { container, getByRole, play, update } = await render(tile({}));
    await update(tile({ status: 'matched' }));
    await vi.waitFor(() => expect(container.querySelector('.ds-face-badge')).not.toBeNull());
    expect(getByRole('button', { name: 'key, pair found' }).element()).toBeTruthy();
    expect(play.mock.calls).toEqual([['match']]);
    expect(said(container)).toBe('key, pair found');
    await vi.waitFor(() => expectNoAxeProblems(container));
  });

  it('önce açılmış olan eş sessizce basar: ses ve duyuru ikinci taştandır', async () => {
    const { container, play, update } = await render(tile({ status: 'flipped' }));
    await update(tile({ status: 'matched' }));
    await vi.waitFor(() => expect(container.querySelector('.ds-face-badge')).not.toBeNull());
    expect(play).not.toHaveBeenCalled();
    expect(said(container)).toBe('');
  });

  it('azaltılmış harekette dönmez, yüz değişir', async () => {
    const { container, update } = await render(tile({}), { motion: 'reduce' });
    await update(tile({ status: 'flipped' }));
    const back = container.querySelector('.ds-flip__side--back')!;
    expect(getComputedStyle(back).transform).toBe('none');
    await vi.waitFor(() => expect(getComputedStyle(back).opacity).toBe('1'));
  });

  it('boyu dokunma alanından büyüktür ve açılınca değişmez', async () => {
    for (const size of memoryTileSizes) {
      const { getByRole, update, unmount } = await render(tile({ size }));
      const height = getByRole('button').element().getBoundingClientRect().height;
      expect(height).toBe({ md: 128, lg: 192 }[size]);
      await update(tile({ size, status: 'matched' }));
      expect((getByRole('button').element() as HTMLElement).offsetHeight).toBe(height);
      await unmount();
    }
  });

  it('geniş telefonda ve büyük yazının tek sütununda ızgaradaki gözünü doldurur', async () => {
    const { container } = await render(
      <div style={{ width: 382 }}>
        <Grid itemWidth="xs">
          {tile({})}
          {tile({})}
        </Grid>
      </div>,
    );
    const widths = () => [...container.querySelectorAll('.ds-memory-tile')].map((held) => held.getBoundingClientRect().width);
    expect(widths()).toEqual([183, 183]);
    document.documentElement.style.fontSize = '200%';
    await vi.waitFor(() => expect(widths()).toEqual([382, 382]));
    document.documentElement.style.fontSize = '';
  });

  it('açılan taşın kelimesi İngilizce, yeri arayüzün dilinde okunur', async () => {
    const { getByRole } = await render(<MemoryTile text="key" position={{ value: 3, total: 8 }} status="flipped" onPress={() => {}} />, { locale: 'tr' });
    const name = document.getElementById(getByRole('button').element().getAttribute('aria-labelledby')!)!;
    expect(name.textContent).toContain(trMessages.MemoryTile.position(3, 8));
    expect([...name.querySelectorAll('[lang=en]')].map((node) => node.textContent)).toEqual(['key']);
  });

  it('kapalı ve açık yüzün kenarı çizilir: basılan parça çizgisini dışarıdan almaz', async () => {
    const { container } = await render(
      <>
        {tile({})}
        {tile({ status: 'matched' })}
      </>,
    );
    const { lineWidth } = getTokens();
    const faces = [...container.querySelectorAll('.ds-memory-tile__face')];
    expect(faces.map((face) => parseFloat(getComputedStyle(face).borderTopWidth))).toEqual(faces.map(() => lineWidth.control));
    expect(faces.length).toBeGreaterThan(1);
  });
});
