import { controlSizes } from '@tofygo/core';
import { ListenIcon, StarIcon } from '@tofygo/icons';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { IconButton } from './IconButton.tsx';

describe('IconButton', () => {
  it('adı vardır, basılınca haber verir', async () => {
    const onPress = vi.fn();
    const { getByRole } = await render(<IconButton icon={ListenIcon} label="Listen" onPress={onPress} />);
    await getByRole('button', { name: 'Listen' }).click();
    expect(onPress).toHaveBeenCalledOnce();
  });

  it('açık ve kapalı durumunu söyler', async () => {
    const { getByRole } = await render(<IconButton icon={StarIcon} label="Favourite" selected />);
    await expect.element(getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  });

  it('her boyda dokunma alanı en az 48 × 48 px', async () => {
    const { getByTestId } = await render(controlSizes.map((size) => <IconButton key={size} size={size} testID={size} icon={ListenIcon} label={size} />));
    for (const size of controlSizes) {
      const touch = touchSize(getByTestId(size).element());
      expect(touch.width).toBeGreaterThanOrEqual(48);
      expect(touch.height).toBeGreaterThanOrEqual(48);
    }
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <>
        <IconButton icon={ListenIcon} label="Listen" variant="primary" round size="xl" />
        <IconButton icon={ListenIcon} label="Loading" loading />
        <IconButton icon={ListenIcon} label="Disabled" disabled />
      </>,
    );
    await expectNoAxeProblems(container);
  });
});
