import { StarIcon } from '@ds/icons';
import { getTokens } from '@ds/tokens/native';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { rgbOf } from '../../test/color.ts';
import { expectNoAxeProblems, render, touchGap, touchSize } from '../../test/render.tsx';
import { Card } from '../Card/Card.tsx';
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
    const { getByRole, play } = await render(<Chip onChange={onChange}>Animals</Chip>);
    const chip = getByRole('button', { name: 'Animals' });
    const width = chip.element().getBoundingClientRect().width;
    await expect.element(chip).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(chip);
    await expect.element(chip).toHaveAttribute('aria-pressed', 'true');
    expect(chip.element().getBoundingClientRect().width).toBe(width);
    await userEvent.click(chip);
    expect(onChange.mock.calls).toEqual([[true], [false]]);
    expect(play.mock.calls).toEqual([['select'], ['select']]);
  });

  it('seçim çizgisi kartın içinde de çipin kenarı kadardır', async () => {
    const { container } = await render(
      <>
        <Chip defaultSelected>Animals</Chip>
        <Card>
          <Chip defaultSelected>Food</Chip>
        </Card>
      </>,
    );
    const lines = [...container.querySelectorAll('.ds-chip .ds-state')].map((state) => getComputedStyle(state).borderTopWidth);
    expect(lines).toEqual(Array(2).fill(getComputedStyle(container.querySelector('.ds-chip')!).borderTopWidth));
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

  it('kaldırma butonunun odak halkası yazının üstüne binmez', async () => {
    const { container, getByRole } = await render(<Chip onRemove={() => {}}>Class 4B</Chip>);
    await userEvent.tab();
    const remove = getByRole('button', { name: 'Remove Class 4B' });
    await expect.element(remove).toHaveFocus();
    const { outlineStyle, outlineWidth, outlineOffset } = getComputedStyle(remove.element());
    expect(outlineStyle).toBe('solid');
    const ring = remove.element().getBoundingClientRect().left - Number.parseFloat(outlineWidth) - Number.parseFloat(outlineOffset);
    expect(ring).toBeGreaterThanOrEqual(container.querySelector('.ds-chip__label')!.getBoundingClientRect().right);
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

  it('basılı ton iki butonlu ve yalnızca silinen çipte de görünür', async () => {
    const { container } = await render(
      <>
        <Chip onChange={() => {}} onRemove={() => {}}>Animals</Chip>
        <Chip onChange={() => {}} onRemove={() => {}} selected>Food</Chip>
        <Chip onRemove={() => {}}>Places</Chip>
        <Chip onPress={() => {}}>Colors</Chip>
      </>,
    );
    const { fill } = getTokens().chip;
    const tones = [...container.querySelectorAll('.ds-press')].map((part) => getComputedStyle(part, '::before').backgroundColor);
    expect(tones).toEqual([fill.pressed, fill.pressed, fill.selectedPressed, fill.selectedPressed, fill.plainPressed, fill.pressed].map(rgbOf));
  });
});
