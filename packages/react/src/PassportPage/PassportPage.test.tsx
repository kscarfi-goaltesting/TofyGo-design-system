import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { PassportPage } from './PassportPage.tsx';

const stamps = [
  { city: 'london', stamped: true, note: '24 May' },
  { city: 'istanbul', stamped: true },
  { city: 'tokyo', stamped: false },
] as const;

describe('PassportPage', () => {
  it('sayfanın adını, damga sayısını ve damgaları okur', async () => {
    const { container, getByRole, getByText } = await render(<PassportPage title="My passport" stamps={stamps} />);
    await expect.element(getByRole('region', { name: 'My passport' })).toBeVisible();
    await expect.element(getByRole('heading', { name: 'My passport', level: 2 })).toBeVisible();
    await expect.element(getByText('2 stamps', { exact: true })).toBeVisible();
    await expect.element(getByRole('img', { name: 'London stamp', exact: true })).toBeVisible();
    await expect.element(getByRole('img', { name: 'A space for the Tokyo stamp' })).toBeVisible();
    expect(container.querySelectorAll('li')).toHaveLength(3);
    expect(container.querySelector('button')).toBeNull();
    await expectNoAxeProblems(container);
  });

  it('basılan damga butondur, boş yer değildir', async () => {
    const press = vi.fn();
    const { container, getByRole } = await render(<PassportPage title="My passport" stamps={stamps} onPressStamp={press} />);
    expect(container.querySelectorAll('button')).toHaveLength(2);
    await getByRole('button', { name: 'London stamp 24 May' }).click();
    expect(press).toHaveBeenCalledExactlyOnceWith('london');
    await expectNoAxeProblems(container);
  });

  it('yalnızca yeni damga basılır, sayfa onunla iner', async () => {
    const { container, onSound } = await render(<PassportPage title="My passport" stamps={stamps} newStamp="istanbul" />);
    expect(container.querySelectorAll('[data-playing]')).toHaveLength(1);
    await expect.poll(() => getComputedStyle(container.querySelector('section')!).animationName).toBe('tg-passport-page-sink');
    await expect.poll(() => onSound.mock.calls).toEqual([['stamp']]);
    await expect.poll(() => container.querySelector('[data-playing]'), { timeout: 4000 }).toBeNull();
  });

  it('damga yokken ilk şehri sorar', async () => {
    const { getByText } = await render(<PassportPage title="My passport" stamps={[{ city: 'tokyo', stamped: false }]} />);
    await expect.element(getByText('No stamps yet. Where first?')).toBeVisible();
  });
});
