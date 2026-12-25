import { controlSizes } from '@ds/core';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { SegmentedControl } from './SegmentedControl.tsx';

const levels = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

/** Dokunulan yer: yazının bulunduğu bütün parça. */
const segment = (input: { element(): Element }) => input.element().closest('label')!;

describe('SegmentedControl', () => {
  it('seçim hiç boş kalmaz: açık olan ilk seçenek seçilidir', async () => {
    const { getByRole, container } = await render(<SegmentedControl label="Level" options={[{ value: 'x', label: 'Closed', disabled: true }, ...levels]} />);
    await expect.element(getByRole('radiogroup', { name: 'Level' })).toBeVisible();
    await expect.element(getByRole('radio', { name: 'Easy' })).toBeChecked();
    await expectNoAxeProblems(container);
  });

  it('dokununca değişir ve haber verir', async () => {
    const onChange = vi.fn();
    const { getByRole, play } = await render(<SegmentedControl label="Level" options={levels} onChange={onChange} />);
    await userEvent.click(segment(getByRole('radio', { name: 'Hard' })));
    await expect.element(getByRole('radio', { name: 'Hard' })).toBeChecked();
    expect(onChange.mock.calls).toEqual([['hard']]);
    expect(play.mock.calls).toEqual([['select']]);
  });

  it('tek Tab durağıdır, ok tuşları seçer ve kapalı seçeneği atlar', async () => {
    const options = levels.map((level) => ({ ...level, disabled: level.value === 'medium' }));
    const { getByRole } = await render(<SegmentedControl label="Level" options={options} />);
    await userEvent.tab();
    await expect.element(getByRole('radio', { name: 'Easy' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect.element(getByRole('radio', { name: 'Hard' })).toBeChecked();
    await userEvent.tab();
    await expect.element(getByRole('radio', { name: 'Hard' })).not.toHaveFocus();
  });

  it('denetimli kullanımda değeri ekran belirler', async () => {
    const { getByRole, update } = await render(<SegmentedControl label="Level" options={levels} value="easy" />);
    await userEvent.click(segment(getByRole('radio', { name: 'Hard' })));
    await expect.element(getByRole('radio', { name: 'Easy' })).toBeChecked();
    await update(<SegmentedControl label="Level" options={levels} value="hard" />);
    await expect.element(getByRole('radio', { name: 'Hard' })).toBeChecked();
  });

  it('her boyda parçalar 48 px alandan basılır', async () => {
    const { container } = await render(controlSizes.map((size) => <SegmentedControl key={size} label={size} size={size} options={levels} />));
    for (const segment of container.querySelectorAll('label')) expect(touchSize(segment).height).toBeGreaterThanOrEqual(48);
  });

  it('dar kapta taşmaz, sığmayan parça alt satıra iner', async () => {
    const { getByRole } = await render(
      <div style={{ width: 200 }}>
        <SegmentedControl label="Report" options={[{ value: 'a', label: 'Every single day' }, { value: 'b', label: 'Once a week' }]} />
      </div>,
    );
    const track = getByRole('radiogroup').element();
    expect(track.scrollWidth).toBeLessThanOrEqual(track.clientWidth);
    expect(track.getBoundingClientRect().width).toBeLessThanOrEqual(200);
  });

  it('yan boşluğu daralan parçalar kabın enini bölüşür, dizi kısalmaz', async () => {
    const box = (width: number) => (
      <div style={{ width }}>
        <SegmentedControl label="Level" size="xl" options={levels} />
      </div>
    );
    const { getByRole, update } = await render(box(600));
    const track = getByRole('radiogroup').element().querySelector<HTMLElement>('.ds-segmented-control__track') ?? (getByRole('radiogroup').element() as HTMLElement);
    const natural = Math.floor(track.getBoundingClientRect().width);
    expect(natural).toBeLessThan(600);
    await update(box(natural - 20));
    await expect.poll(() => track.dataset.fit).toBe('close');
    expect(track.getBoundingClientRect().width).toBe(natural - 20);
    const parts = [...track.querySelectorAll('label')].map((part) => part.getBoundingClientRect());
    expect(new Set(parts.map(({ top }) => top)).size).toBe(1);
  });

  it('form içinde adıyla gönderilir', async () => {
    const { container } = await render(
      <form>
        <SegmentedControl label="Level" name="level" options={levels} defaultValue="medium" />
      </form>,
    );
    expect(new FormData(container.querySelector('form')!).get('level')).toBe('medium');
  });
});
