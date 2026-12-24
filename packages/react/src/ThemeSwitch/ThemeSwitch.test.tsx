import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { ThemeSwitch } from './ThemeSwitch.tsx';

describe('ThemeSwitch', () => {
  it('üç seçenek adıyla okunur; seçim bildirilir, değer dışarıdan gelir', async () => {
    const onChange = vi.fn();
    const { getByRole, getByText, update } = await render(<ThemeSwitch value="auto" onChange={onChange} />);
    await expect.element(getByRole('radiogroup', { name: 'Theme' })).toBeInTheDocument();
    await expect.element(getByRole('radio', { name: 'Automatic' })).toBeChecked();
    await userEvent.click(getByText('Dark'), { force: true });
    expect(onChange).toHaveBeenCalledExactlyOnceWith('dark');
    await expect.element(getByRole('radio', { name: 'Automatic' })).toBeChecked();
    await update(<ThemeSwitch value="light" onChange={onChange} label="Look" />);
    await expect.element(getByRole('radiogroup', { name: 'Look' }).getByRole('radio', { name: 'Light' })).toBeChecked();
  });

  it('ok tuşu yandaki temayı seçer', async () => {
    const onChange = vi.fn();
    await render(<ThemeSwitch value="light" onChange={onChange} />);
    await userEvent.keyboard('{Tab}{ArrowRight}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith('dark');
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(<ThemeSwitch value="auto" onChange={() => {}} />, { audience: 'adult' });
    await expectNoAxeProblems(container);
  });
});
