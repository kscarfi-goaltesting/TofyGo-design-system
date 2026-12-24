import { describe, expect, it } from 'vitest';
import { avatarInks } from '@tofygo/core';
import { SuitcaseIcon } from '@tofygo/icons';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Avatar } from './Avatar.tsx';

describe('Avatar', () => {
  it('adı ekran okuyucuya söyler, baş harfi gösterir', async () => {
    const screen = await render(<Avatar name="Deniz" />);
    const avatar = screen.getByRole('img', { name: 'Deniz' });
    await expect.element(avatar).toHaveTextContent('D');
    await expectNoAxeProblems(screen.container);
  });

  it('baş harfi dilin kuralıyla büyütür', async () => {
    const screen = await render(<Avatar name="irem" />, { locale: 'tr' });
    await expect.element(screen.getByRole('img', { name: 'irem' })).toHaveTextContent('İ');
  });

  it('adı yanında yazıyorsa susar', async () => {
    const screen = await render(<Avatar name="Deniz" decorative testID="avatar" />);
    expect(screen.getByRole('img').elements()).toHaveLength(0);
    await expect.element(screen.getByTestId('avatar')).toHaveAttribute('aria-hidden', 'true');
  });

  it('ad boşsa pati izi çizer ve ekran okuyucuyu meşgul etmez', async () => {
    const screen = await render(<Avatar name="" testID="avatar" />);
    expect(screen.getByTestId('avatar').element().querySelector('svg')).not.toBeNull();
    expect(screen.getByRole('img').elements()).toHaveLength(0);
  });

  it('damga gelince mürekkep çekilir, damganın yerine nesne de konabilir', async () => {
    const screen = await render(
      <>
        <Avatar name="Mira" city="istanbul" testID="stamp" />
        <Avatar name="Ada" city="istanbul" item={SuitcaseIcon} testID="item" />
      </>,
    );
    const stamp = screen.getByTestId('stamp').element();
    await expect.poll(() => stamp.querySelector('.tg-art[data-ready] svg')).not.toBeNull();
    expect(getComputedStyle(stamp).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(screen.getByTestId('item').element().querySelector('.tg-art')).toBeNull();
  });

  it('boylar 32, 48 ve 80 px, her mürekkebin rengi ayrı', async () => {
    const screen = await render(
      <>
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <Avatar key={size} name="Deniz" size={size} testID={size} />
        ))}
        {avatarInks.map((ink) => (
          <Avatar key={ink} name="Deniz" ink={ink} testID={ink} />
        ))}
      </>,
    );
    expect(['sm', 'md', 'lg'].map((size) => screen.getByTestId(size).element().getBoundingClientRect().width)).toEqual([32, 48, 80]);
    expect(new Set(avatarInks.map((ink) => getComputedStyle(screen.getByTestId(ink).element()).backgroundColor)).size).toBe(5);
  });
});
