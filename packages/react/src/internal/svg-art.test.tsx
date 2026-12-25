import { expect, it, vi } from 'vitest';
import { render } from '../../test/render.tsx';
import { SvgArt } from './SvgArt.tsx';

it('bağlantı yokken inemeyen çizim sessizce boş kalır, bağlantı gelince iner', async () => {
  const load = vi
    .fn<() => Promise<string>>()
    .mockRejectedValueOnce(new TypeError('Failed to fetch'))
    .mockResolvedValue('<svg viewBox="0 0 1 1"></svg>');
  const { container } = await render(<SvgArt name="stamp" load={load} />);
  const art = () => container.querySelector('.ds-art')!;
  await expect.poll(() => load.mock.settledResults.at(-1)?.type).toBe('rejected');
  expect(art().hasAttribute('data-ready')).toBe(false);
  window.dispatchEvent(new Event('online'));
  await expect.poll(() => art().querySelector('svg')).not.toBeNull();
  expect(load).toHaveBeenCalledTimes(2);
  // İnen çizim bir daha istenmez.
  window.dispatchEvent(new Event('online'));
  expect(load).toHaveBeenCalledTimes(2);
});
