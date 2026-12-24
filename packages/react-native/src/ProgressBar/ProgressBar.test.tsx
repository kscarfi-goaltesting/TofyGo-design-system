import { resetWarnings } from '@tofygo/core';
import { render } from '../../test/render.tsx';
import { ProgressBar } from './ProgressBar.tsx';

describe('ProgressBar', () => {
  it('adını ve sayısını söyler', async () => {
    const screen = await render(<ProgressBar label="Words this week" value={6} max={10} />);
    expect(screen.getByRole('progressbar', { name: 'Words this week' })).toHaveAccessibilityValue({ min: 0, max: 10, now: 6, text: '6 of 10' });
    expect(screen.getByText('6 / 10')).toBeOnTheScreen();
  });

  it('sınırın dışına taşmaz, süresi bilinmeyende sayı vermez', async () => {
    const screen = await render(<ProgressBar label="Words" value={14} max={10} />);
    expect(screen.getByRole('progressbar')).toHaveAccessibilityValue({ now: 10 });
    await screen.update(<ProgressBar label="Words" value={null} max={10} />);
    expect(screen.getByRole('progressbar')).toHaveAccessibilityValue({ text: 'In progress' });
    expect(screen.getByRole('progressbar')).not.toHaveProp('aria-valuenow');
  });

  it('çocuk ekranında yüzde yazılınca geliştiriciyi uyarır', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<ProgressBar label="Words" value={40} valueLabel="40%" />);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });
});
