import { describe, expect, it } from 'vitest';
import { avatarColors } from '@ds/core';
import { SuitcaseIcon } from '@ds/icons';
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

  it('ad boşsa amblem çizer ve ekran okuyucuyu meşgul etmez', async () => {
    const screen = await render(<Avatar name="" testID="avatar" />);
    expect(screen.getByTestId('avatar').element().querySelector('svg')).not.toBeNull();
    expect(screen.getByRole('img').elements()).toHaveLength(0);
  });

  it.skipIf(!CSS.supports('text-box', 'trim-both cap alphabetic'))('harfin kendisi ortalanır, satır kutusu değil', async () => {
    const screen = await render(<Avatar name="Deniz" size="lg" testID="lg" />);
    const avatar = screen.getByTestId('lg').element();
    const [frame, letter] = [avatar, avatar.querySelector('.ds-avatar__initial')!].map((element) => element.getBoundingClientRect());
    // Kırpılan kutu büyük harfin boyundadır. Satır kutusu yazının boyundan yüksektir.
    expect(letter!.height).toBeLessThan(parseFloat(getComputedStyle(avatar).fontSize));
    expect(Math.abs(letter!.top + letter!.bottom - frame!.top - frame!.bottom)).toBeLessThan(1);
  });

  it('damga gelince renk çekilir, damganın yerine nesne de konabilir', async () => {
    const screen = await render(
      <>
        <Avatar name="Mira" city="istanbul" testID="stamp" />
        <Avatar name="Ada" city="istanbul" item={SuitcaseIcon} testID="item" />
      </>,
    );
    const stamp = screen.getByTestId('stamp').element();
    await expect.poll(() => stamp.querySelector('.ds-art[data-ready] svg')).not.toBeNull();
    await expect.poll(() => getComputedStyle(stamp).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(getComputedStyle(stamp.querySelector('.ds-avatar__initial')!).opacity).toBe('0');
    expect(screen.getByTestId('item').element().querySelector('.ds-art')).toBeNull();
  });

  it('boylar 32, 48 ve 80 px, beş kişi rengi birbirinden ayrı', async () => {
    const screen = await render(
      <>
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <Avatar key={size} name="Deniz" size={size} testID={size} />
        ))}
        {avatarColors.map((color) => (
          <Avatar key={color} name="Deniz" color={color} testID={`renk-${color}`} />
        ))}
      </>,
    );
    expect(['sm', 'md', 'lg'].map((size) => screen.getByTestId(size).element().getBoundingClientRect().width)).toEqual([32, 48, 80]);
    expect(new Set(avatarColors.map((color) => getComputedStyle(screen.getByTestId(`renk-${color}`).element()).backgroundColor)).size).toBe(5);
  });
});
