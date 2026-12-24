import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { RadioGroup } from './RadioGroup.tsx';

const levels = [
  { value: 'easy', label: 'Easy', description: 'Short words.' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard', disabled: true },
  { value: 'mixed', label: 'Mixed' },
];

describe('RadioGroup', () => {
  it('grubun adı ve sonucu okunur', async () => {
    const { getByRole, container } = await render(<RadioGroup label="How hard?" options={levels} status="not-yet" message="Pick one to go on." />, { audience: 'adult' });
    const group = getByRole('radiogroup', { name: 'How hard?' });
    await expect.element(group).toHaveAccessibleDescription('Pick one to go on.');
    await expect.element(group).toHaveAttribute('aria-invalid', 'true');
    await expectNoAxeProblems(container);
  });

  it('Tab gruba bir kez uğrar, ok tuşu seçer ve kapalı olanı atlar', async () => {
    const onChange = vi.fn();
    const { getByRole, onSound } = await render(
      <>
        <RadioGroup label="How hard?" options={levels} defaultValue="easy" onChange={onChange} />
        <button type="button">After</button>
      </>,
    );
    await userEvent.tab();
    await expect.element(getByRole('radio', { name: 'Easy' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await expect.element(getByRole('radio', { name: 'Mixed' })).toBeChecked();
    expect(onChange.mock.calls).toEqual([['medium'], ['mixed']]);
    expect(onSound.mock.calls).toEqual([['select'], ['select']]);
    await userEvent.tab();
    await expect.element(getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it('denetimli kullanımda seçimi ekran belirler, `null` boş bırakır', async () => {
    const onChange = vi.fn();
    const { getByRole, update } = await render(<RadioGroup label="How hard?" options={levels} value={null} onChange={onChange} />);
    await userEvent.click(getByRole('radio', { name: 'Medium' }).element().closest('label')!);
    expect(onChange).toHaveBeenCalledExactlyOnceWith('medium');
    await expect.element(getByRole('radio', { name: 'Medium' })).not.toBeChecked();
    await update(<RadioGroup label="How hard?" options={levels} value="medium" onChange={onChange} />);
    await expect.element(getByRole('radio', { name: 'Medium' })).toBeChecked();
  });

  it('salt okunur grupta seçim yerinde kalır, zorunlu grup formu tutar', async () => {
    const { getByRole, container } = await render(
      <form>
        <RadioGroup label="Your level" options={levels} readOnly defaultValue="easy" />
        <RadioGroup label="How hard?" options={levels} required name="level" />
      </form>,
    );
    const first = getByRole('radiogroup', { name: 'Your level' });
    await userEvent.click(first.getByRole('radio', { name: 'Medium' }).element().closest('label')!);
    await expect.element(first.getByRole('radio', { name: 'Easy' })).toBeChecked();
    const form = container.querySelector('form')!;
    expect(form.checkValidity()).toBe(false);
    await userEvent.click(getByRole('radiogroup', { name: 'How hard?' }).getByRole('radio', { name: 'Medium' }).element().closest('label')!);
    expect(form.checkValidity()).toBe(true);
    expect(new FormData(form).get('level')).toBe('medium');
  });
});
