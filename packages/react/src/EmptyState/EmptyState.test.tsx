import { describe, expect, it, vi } from 'vitest';
import { resetWarnings } from '@tofygo/core';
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

  it('Tofy yalnızca çocuk ekranında durur', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const child = await render(<EmptyState title="No friends yet" tofy="peek-in" />);
    expect(child.container.querySelector('.tg-tofy-stage')).not.toBeNull();
    await child.unmount();
    const adult = await render(<EmptyState title="No reports yet" tofy="peek-in" />, { audience: 'adult' });
    expect(adult.container.querySelector('.tg-tofy-stage')).toBeNull();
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
});
