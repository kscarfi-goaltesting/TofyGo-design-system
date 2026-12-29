import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { AvatarGroup } from './AvatarGroup.tsx';

const people = ['Deniz', 'Mira', 'Ada', 'Emre', 'Lina', 'Kaan', 'Ece'].map((name) => ({ id: name, name }));

describe('AvatarGroup', () => {
  it('adıyla okunan bir listedir', async () => {
    const screen = await render(<AvatarGroup label="Class 4A" avatars={people} />, { audience: 'adult' });
    await expect.element(screen.getByRole('list', { name: 'Class 4A' })).toBeVisible();
    expect(screen.getByRole('listitem').elements()).toHaveLength(7);
    expect(screen.getByText('+').elements()).toHaveLength(0);
    await expectNoAxeProblems(screen.container);
  });

  it('sığmayanı sayıyla yazar, ekran okuyucuya cümleyle söyler', async () => {
    const screen = await render(<AvatarGroup label="Class 4A" avatars={people} max={4} />, { audience: 'adult' });
    expect(screen.getByRole('img').elements()).toHaveLength(4);
    await expect.element(screen.getByText('+3', { exact: true })).toHaveAttribute('aria-hidden', 'true');
    await expect.element(screen.getByText('3 more people')).toBeInTheDocument();
  });

  it.each(['sm', 'md', 'lg'] as const)('%s boyda sayı yanındaki harfin yanında küçük kalmaz', async (size) => {
    const screen = await render(<AvatarGroup label="Class 4A" avatars={people} max={2} size={size} />, { audience: 'adult' });
    const typeOf = (selector: string) => parseFloat(getComputedStyle(screen.container.querySelector(selector)!).fontSize);
    expect(typeOf('.ds-avatar-group__more')).toBeGreaterThan(typeOf('.ds-avatar__initial') * 0.75);
  });

  it('dar kapta alt satıra iner, taşmaz', async () => {
    const screen = await render(
      <div style={{ width: 160 }}>
        <AvatarGroup label="Class 4A" avatars={people} testID="group" />
      </div>,
      { audience: 'adult' },
    );
    const group = screen.getByTestId('group').element();
    expect(group.scrollWidth).toBeLessThanOrEqual(160);
    expect(group.getBoundingClientRect().height).toBeGreaterThan(96);
  });

  it('biçimi herkese ve sayının kutusuna verir', async () => {
    const screen = await render(<AvatarGroup label="Class 4A" avatars={people} max={3} shape="circle" />, { audience: 'adult' });
    for (const box of screen.container.querySelectorAll('.ds-avatar, .ds-avatar-group__more')) {
      expect(parseFloat(getComputedStyle(box).borderTopLeftRadius)).toBeGreaterThanOrEqual(box.getBoundingClientRect().width / 2);
    }
  });
});
