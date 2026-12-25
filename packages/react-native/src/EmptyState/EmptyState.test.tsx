import { resetWarnings } from '@ds/core';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { EmptyState } from './EmptyState.tsx';

describe('EmptyState', () => {
  it('cümlesi başlıktır, sonraki adımı gösterir', async () => {
    const screen = await render(<EmptyState title="No stamps yet. Where first?" action={<Button>Pick a city</Button>} />);
    expect(screen.getByRole('heading', { name: 'No stamps yet. Where first?' })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Pick a city' })).toBeOnTheScreen();
  });

  it('yetişkin ekranında karakter yerine ikon çizer ve uyarır', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<EmptyState title="No reports yet" character="peek-in" />, { audience: 'adult' });
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });
});
