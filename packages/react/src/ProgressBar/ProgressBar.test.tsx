import { describe, expect, it, vi } from 'vitest';
import { resetWarnings } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { ProgressBar } from './ProgressBar.tsx';

const scaleOf = (root: Element) => {
  const [track, fill] = [root.querySelector('.ds-progress-bar__track')!, root.querySelector('.ds-progress-bar__fill')!].map((node) => node.getBoundingClientRect());
  return (fill!.right - track!.left) / track!.width;
};

describe('ProgressBar', () => {
  it('adını ve sayısını söyler', async () => {
    const screen = await render(<ProgressBar label="Words this week" value={6} max={10} />);
    const bar = screen.getByRole('progressbar', { name: 'Words this week' });
    await expect.element(bar).toHaveAttribute('aria-valuenow', '6');
    await expect.element(bar).toHaveAttribute('aria-valuetext', '6 of 10');
    await expect.element(screen.getByText('6 / 10')).toBeVisible();
    await expect.poll(() => scaleOf(screen.container)).toBeCloseTo(0.6, 2);
    await expectNoAxeProblems(screen.container);
  });

  it('sınırın dışına taşmaz', async () => {
    const screen = await render(<ProgressBar label="Words" value={14} max={10} />);
    await expect.element(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '10');
    await screen.update(<ProgressBar label="Words" value={-3} max={10} />);
    await expect.element(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });

  it('süresi bilinmeyende sayı yerine ne olduğunu söyler', async () => {
    const screen = await render(<ProgressBar label="Saving" value={null} />);
    const bar = screen.getByRole('progressbar', { name: 'Saving' });
    await expect.element(bar).not.toHaveAttribute('aria-valuenow');
    await expect.element(bar).toHaveAttribute('aria-valuetext', 'In progress');
    expect(bar.element().getAnimations({ subtree: true })).toHaveLength(1);
  });

  it('azaltılmış harekette süresi bilinmeyen çubuk durur', async () => {
    const screen = await render(<ProgressBar label="Saving" value={null} />, { motion: 'reduce' });
    expect(screen.getByRole('progressbar').element().getAnimations({ subtree: true }).filter(({ playState }) => playState === 'running')).toHaveLength(0);
    expect(scaleOf(screen.container)).toBeCloseTo(0.4, 2);
  });

  it('ad gizliyse sayı çubuğun yanına geçer, ad yine okunur', async () => {
    const screen = await render(<ProgressBar label="Words" hideLabel value={2} max={4} />);
    const bar = screen.getByRole('progressbar', { name: 'Words' }).element().getBoundingClientRect();
    // Arada yalnızca bir boşluk vardır: gelmemiş işaretin yeri ayrılmaz.
    expect(screen.getByText('2 / 4').element().getBoundingClientRect().left - bar.right).toBeCloseTo(getTokens().progressBar.space, 0);
  });

  it('çocuk ekranında yüzde yazılınca geliştiriciyi uyarır', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<ProgressBar label="Upload" value={40} valueLabel="40%" />, { audience: 'adult' });
    expect(warn).not.toHaveBeenCalled();
    await render(<ProgressBar label="Words" value={40} valueLabel="40%" />);
    expect(warn).toHaveBeenCalledOnce();
    warn.mockRestore();
  });

  it('duran işin nedeni yazılmazsa geliştiriciyi uyarır', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<ProgressBar label="Class list" value={6} max={10} status="danger" message="The upload stopped. Try again." />, { audience: 'adult' });
    expect(warn).not.toHaveBeenCalled();
    await render(<ProgressBar label="Class list" value={6} max={10} status="danger" />, { audience: 'adult' });
    expect(warn).toHaveBeenCalledExactlyOnceWith(expect.stringContaining('message'));
    warn.mockRestore();
  });
});
