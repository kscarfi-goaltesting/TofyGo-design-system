import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { ThemeSwitch } from './ThemeSwitch.tsx';

const user = userEvent.setup();

describe('ThemeSwitch', () => {
  it('üç seçenek adıyla okunur; seçim bildirilir, değer dışarıdan gelir', async () => {
    const onChange = jest.fn();
    const { getByRole, getAllByRole } = await render(<ThemeSwitch value="auto" onChange={onChange} />);
    expect(getAllByRole('radio')).toHaveLength(3);
    expect(getByRole('radio', { name: 'Automatic' })).toBeChecked();
    await user.press(getByRole('radio', { name: 'Dark' }));
    expect(onChange).toHaveBeenCalledWith('dark');
    expect(getByRole('radio', { name: 'Automatic' })).toBeChecked();
  });
});
