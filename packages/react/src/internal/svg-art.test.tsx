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

it('renkli lekenin üstündeki çizim belirirken leke yerinde kalır', async () => {
  const { container } = await render(<SvgArt name="cat" className="ds-spot" load={async () => '<svg viewBox="0 0 1 1"></svg>'} />);
  const art = container.querySelector('.ds-art')!;
  await expect.poll(() => art.querySelector('svg')).not.toBeNull();
  expect(getComputedStyle(art).animationName).toBe('none');
  expect(getComputedStyle(art.querySelector('svg')!).animationName).toBe('ds-fade');
});
