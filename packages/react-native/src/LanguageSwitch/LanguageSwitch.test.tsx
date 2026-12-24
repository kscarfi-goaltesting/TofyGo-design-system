import { userEvent, waitFor } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { LanguageSwitch } from './LanguageSwitch.tsx';

const user = userEvent.setup();
const languages = [
  { code: 'en', name: 'English' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' },
];

describe('LanguageSwitch', () => {
  it('üç dilde hepsi görünür; seçilen kod bildirilir, değer dışarıdan gelir', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(<LanguageSwitch languages={languages.slice(0, 3)} value="en" onChange={onChange} />);
    await user.press(getByRole('radio', { name: 'Türkçe' }));
    expect(onChange).toHaveBeenCalledWith('tr');
    expect(getByRole('radio', { name: 'English' })).toBeChecked();
  });

  it('dört dilde liste olur', async () => {
    const onChange = jest.fn();
    const { getByRole, queryByRole } = await render(<LanguageSwitch languages={languages} value="tr" onChange={onChange} />);
    expect(queryByRole('radio')).toBeNull();
    const field = getByRole('combobox', { name: 'Language' });
    expect(field).toHaveAccessibilityValue({ text: 'Türkçe' });
    await user.press(field);
    const row = { name: 'Français', includeHiddenElements: true };
    await waitFor(() => expect(getByRole('button', row)).toBeTruthy());
    await user.press(getByRole('button', row));
    expect(onChange).toHaveBeenCalledWith('fr');
  });
});
