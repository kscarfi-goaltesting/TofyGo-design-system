import { page, userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { LanguageSwitch } from './LanguageSwitch.tsx';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' },
];

describe('LanguageSwitch', () => {
  it('üç dilde hepsi görünür; seçilen kod bildirilir, değer dışarıdan gelir', async () => {
    const onChange = vi.fn();
    const three = languages.slice(0, 3);
    const { getByRole, getByText, update } = await render(<LanguageSwitch languages={three} value="en" onChange={onChange} />);
    await expect.element(getByRole('radiogroup', { name: 'Language' })).toBeInTheDocument();
    // Her dilin adı kendi dilinde seslendirilir.
    await expect.element(getByText('Türkçe')).toHaveAttribute('lang', 'tr');
    await userEvent.click(getByText('Türkçe'), { force: true });
    expect(onChange).toHaveBeenCalledExactlyOnceWith('tr');
    await expect.element(getByRole('radio', { name: 'English' })).toBeChecked();
    await update(<LanguageSwitch languages={three} value="tr" onChange={onChange} />);
    await expect.element(getByRole('radio', { name: 'Türkçe' })).toBeChecked();
  });

  it('dört dilde liste olur', async () => {
    const onChange = vi.fn();
    const { getByRole } = await render(<LanguageSwitch languages={languages} value="tr" onChange={onChange} />);
    await expect.element(getByRole('radio')).not.toBeInTheDocument();
    await userEvent.click(getByRole('button', { name: 'Language Türkçe' }));
    const french = page.getByRole('option', { name: 'Français' });
    await expect.element(french).toBeVisible();
    expect(french.element().querySelector('[lang]')?.getAttribute('lang')).toBe('fr');
    await userEvent.click(french);
    expect(onChange).toHaveBeenCalledExactlyOnceWith('fr');
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <>
        <LanguageSwitch languages={languages.slice(0, 2)} value="en" onChange={() => {}} />
        <LanguageSwitch label="App language" languages={languages} value="en" onChange={() => {}} />
      </>,
      { audience: 'adult' },
    );
    await expectNoAxeProblems(container);
  });
});
