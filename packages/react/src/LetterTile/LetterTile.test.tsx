import { letterTileSizes } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { rgbOf } from '../../test/color.ts';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { ScreenTransition } from '../ScreenTransition/ScreenTransition.tsx';
import { LetterTile } from './LetterTile.tsx';

describe('LetterTile', () => {
  it('harfi ve yerini söyler, basınca harf sesi ister', async () => {
    const onPress = vi.fn();
    const { container, getByRole, play } = await render(<LetterTile letter="b" position={{ value: 2, total: 5 }} onPress={onPress} />);
    await userEvent.click(getByRole('button', { name: 'Letter b, 2 of 5', exact: true }));
    await userEvent.keyboard('{Enter}');
    expect(onPress).toHaveBeenCalledTimes(2);
    expect(play).toHaveBeenCalledWith('letter');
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
    expect(button.element().querySelector('.ds-letter__face')).toBeNull();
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

  it('kapalı harf iki temada da geri çekilir: basılabilen harfle aynı dolguyu taşımaz', async () => {
    for (const theme of ['light', 'dark'] as const) {
      const { container, unmount } = await render(
        (['idle', 'disabled'] as const).map((status) => <LetterTile key={status} letter="b" status={status} onPress={() => {}} />),
        { theme },
      );
      const [open, closed] = [...container.querySelectorAll('.ds-letter__face')].map((face) => getComputedStyle(face).backgroundColor);
      expect(closed).not.toBe(open);
      expect(closed).toBe(rgbOf(getTokens({ theme }).surface.sunken));
      await unmount();
    }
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

  it('işaret hiçbir harfe değmez, taş yazıyla birlikte büyür', async () => {
    const letters = ['p', 'q', 'l', 'm', 'd', 'b', 'W'];
    for (const text of ['', '200%']) {
      document.documentElement.style.fontSize = text;
      const { container, unmount } = await render(
        letterTileSizes.flatMap((size) => letters.map((letter) => <LetterTile key={size + letter} size={size} letter={letter} status="correct" />)),
      );
      await document.fonts.ready;
      await vi.waitFor(() => {
        for (const tile of container.querySelectorAll('.ds-letter')) {
          const glyph = tile.querySelector('.ds-letter__face')!;
          const style = getComputedStyle(glyph);
          const range = document.createRange();
          range.selectNode([...glyph.childNodes].find((node) => node.nodeType === Node.TEXT_NODE)!);
          const line = range.getBoundingClientRect();
          // Harfin mürekkebi: satırın değil, çizilen harfin kutusu.
          const pen = document.createElement('canvas').getContext('2d')!;
          pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
          const ink = pen.measureText(glyph.textContent!);
          const base = line.top + (line.height + ink.fontBoundingBoxAscent - ink.fontBoundingBoxDescent) / 2;
          const right = line.left + ink.actualBoundingBoxRight;
          const [mark, box] = [tile.querySelector('.ds-face-badge__pill')!.getBoundingClientRect(), tile.getBoundingClientRect()];
          // Yuvarlak işaretin merkezinden mürekkebin sağ üst köşesine uzaklık.
          const [x, y] = [mark.left + mark.width / 2, mark.top + mark.height / 2];
          const far = Math.hypot(Math.max(0, x - right), Math.max(0, base - ink.actualBoundingBoxAscent - y));
          expect(far, `${glyph.textContent} ${text}`).toBeGreaterThan(mark.width / 2);
          expect(line.left).toBeGreaterThan(box.left);
          expect(line.right).toBeLessThan(box.right);
          expect(base + ink.actualBoundingBoxDescent).toBeLessThan(box.bottom);
        }
      });
      await unmount();
    }
    document.documentElement.style.fontSize = '';
  });

  it('harf İngilizce, cümlesi arayüzün dilinde okunur', async () => {
    const { container, getByRole } = await render(<LetterTile letter="b" onPress={() => {}} />, { locale: 'tr' });
    const name = document.getElementById(getByRole('button').element().getAttribute('aria-labelledby')!)!;
    expect([...name.querySelectorAll('[lang=en]')].map((node) => node.textContent)).toEqual(['b']);
    expect(name.textContent!.length).toBeGreaterThan(1);
    await expectNoAxeProblems(container);
  });

  it('ekran geçişinin içinde de sonucun rengi kendi anında gelir', async () => {
    const show = (status: 'idle' | 'correct') => (
      <ScreenTransition screenKey="spell">
        <LetterTile letter="b" status={status} />
      </ScreenTransition>
    );
    const { container, update } = await render(show('idle'));
    await update(show('correct'));
    const [arriving] = container.querySelector('.ds-letter .ds-state')!.getAnimations();
    expect(arriving!.effect!.getTiming().delay).toBeGreaterThan(0);
  });
});
