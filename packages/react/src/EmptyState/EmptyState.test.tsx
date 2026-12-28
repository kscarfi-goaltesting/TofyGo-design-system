import { describe, expect, it, vi } from 'vitest';
import { hasCharacter } from '@ds/brand';
import { resetWarnings } from '@ds/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { EmptyState } from './EmptyState.tsx';

describe('EmptyState', () => {
  it('cümlesiyle adlanan bir bölümdür, sonraki adımı gösterir', async () => {
    const screen = await render(<EmptyState title="No stamps yet. Where first?" action={<Button>Pick a city</Button>} />);
    await expect.element(screen.getByRole('region', { name: 'No stamps yet. Where first?' })).toBeVisible();
    await expect.element(screen.getByRole('button', { name: 'Pick a city' })).toBeVisible();
    await expectNoAxeProblems(screen.container);
  });

  it('karakter yalnızca çocuk ekranında durur', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const child = await render(<EmptyState title="No friends yet" character="peek-in" />);
    expect(child.container.querySelector('.ds-character-stage') !== null).toBe(hasCharacter);
    await child.unmount();
    const adult = await render(<EmptyState title="No reports yet" character="peek-in" />, { audience: 'adult' });
    expect(adult.container.querySelector('.ds-character-stage')).toBeNull();
    expect(warn).toHaveBeenCalledOnce();
    warn.mockRestore();
  });

  it('dar kapta taşmaz', async () => {
    const screen = await render(
      <div style={{ width: 200 }}>
        <EmptyState title="No stamps yet. Where first?" description="Every city gives you one stamp." size="lg" testID="empty" />
      </div>,
    );
    expect(screen.getByTestId('empty').element().scrollWidth).toBeLessThanOrEqual(200);
  });

  it('uzun kelime dar yerde ortadan bölünmez, yazı küçülür', async () => {
    const { container } = await render(
      <div style={{ containerType: 'inline-size', width: 170 }}>
        <EmptyState title="Öğretmenlerinizin notları" />
      </div>,
    );
    await document.fonts.ready;
    const words = container.querySelector('.ds-heading .ds-whole')!.firstChild!;
    const range = document.createRange();
    range.selectNodeContents(words);
    range.setEnd(words, 'Öğretmenlerinizin'.length);
    expect(range.getClientRects()).toHaveLength(1);
    expect(Number.parseFloat(getComputedStyle(words.parentElement!).fontSize)).toBeGreaterThanOrEqual(15);
  });
});
