import { StarIcon } from '@tofygo/icons';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchGap, touchSize } from '../../test/render.tsx';
import { Chip } from './Chip.tsx';

describe('Chip', () => {
  it('yalnızca okunan çip buton değildir', async () => {
    const { container, getByText } = await render(<Chip icon={StarIcon}>Reading</Chip>);
    await expect.element(getByText('Reading')).toBeVisible();
    expect(container.querySelector('button')).toBeNull();
    await expectNoAxeProblems(container);
  });

  it('seçilir, bırakılır ve genişliği değişmez', async () => {
    const onChange = vi.fn();
    const { getByRole, onSound } = await render(<Chip onChange={onChange}>Animals</Chip>);
    const chip = getByRole('button', { name: 'Animals' });
    const width = chip.element().getBoundingClientRect().width;
    await expect.element(chip).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(chip);
    await expect.element(chip).toHaveAttribute('aria-pressed', 'true');
    expect(chip.element().getBoundingClientRect().width).toBe(width);
    await userEvent.click(chip);
    expect(onChange.mock.calls).toEqual([[true], [false]]);
    expect(onSound.mock.calls).toEqual([['select'], ['select']]);
  });

  it('klavyeyle seçilir', async () => {
    const onChange = vi.fn();
    const { getByRole } = await render(<Chip onChange={onChange}>Animals</Chip>);
    await userEvent.tab();
    await expect.element(getByRole('button')).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('kaldırma butonu neyi kaldırdığını söyler ve iç içe buton olmaz', async () => {
    const onRemove = vi.fn();
    const onChange = vi.fn();
    const { getByRole, container } = await render(
      <Chip selected onChange={onChange} onRemove={onRemove}>
        Animals
      </Chip>,
    );
    await userEvent.click(getByRole('button', { name: 'Remove Animals' }));
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();
    expect(container.querySelector('button button')).toBeNull();
    await expectNoAxeProblems(container);
  });

  it('küçük çip ve kaldırma butonu 48 px alandan basılır', async () => {
    const { getByRole } = await render(
      <Chip size="sm" onPress={() => {}} onRemove={() => {}}>
        A1
      </Chip>,
    );
    for (const name of ['A1', 'Remove A1']) {
      const { width, height } = touchSize(getByRole('button', { name, exact: true }).element());
      expect(width).toBeGreaterThanOrEqual(48);
      expect(height).toBeGreaterThanOrEqual(48);
    }
  });

  it('kapalıyken basılmaz ama odak alır', async () => {
    const onChange = vi.fn();
    const { getByRole } = await render(
      <Chip disabled onChange={onChange}>
        Animals
      </Chip>,
    );
    const chip = getByRole('button');
    await expect.element(chip).toHaveAttribute('aria-disabled', 'true');
    await userEvent.tab();
    await expect.element(chip).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('uzun yazı kabını taşırmaz, alt satıra iner', async () => {
    const { getByRole } = await render(
      <div style={{ width: 160 }}>
        <Chip onChange={() => {}}>Things we saw at the station</Chip>
      </div>,
    );
    const box = getByRole('button').element().getBoundingClientRect();
    expect(box.width).toBeLessThanOrEqual(160);
    expect(box.height).toBeGreaterThan(48);
  });

  it('basılan çiplerin alanları arasında yan yana ve alt alta 8 px kalır', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 260 }}>
        {(['sm', 'md'] as const).map((size) => (
          <div key={size} data-row="" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['Animals', 'Food', 'Weather', 'Music'].map((name) => (
              <Chip key={name} size={size} onChange={() => {}}>
                {name}
              </Chip>
            ))}
          </div>
        ))}
        {(['sm', 'md'] as const).map((size) => (
          <div key={size} data-row="" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['Animals', 'Food', 'Weather', 'Music'].map((name) => (
              <Chip key={name} size={size} onRemove={() => {}}>
                {name}
              </Chip>
            ))}
          </div>
        ))}
      </div>,
    );
    for (const row of container.querySelectorAll('[data-row]')) expect(touchGap([...row.querySelectorAll('button')])).toBeGreaterThanOrEqual(8);
  });
});
