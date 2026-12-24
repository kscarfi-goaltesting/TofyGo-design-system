import { userEvent, waitFor } from '@testing-library/react-native';
import { controlSizes } from '@tofygo/core';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { Select } from './Select.tsx';

const user = userEvent.setup();
const options = ['Ankara', 'Işık', 'İstanbul'].map((label) => ({ value: label, label }));
const hidden = { includeHiddenElements: true };

describe('Select', () => {
  it('adı ve değeriyle okunur; basınca liste açılır, seçince kapanır', async () => {
    const onChange = jest.fn();
    const { getByRole, queryByRole, onSound, onHaptic } = await render(<Select label="City" placeholder="Pick a city" options={options} defaultValue="Ankara" onChange={onChange} />);
    const field = getByRole('combobox', { name: 'City' });
    expect(field).toHaveAccessibilityValue({ text: 'Ankara' });
    expect(field).toBeCollapsed();
    await user.press(field);
    expect(onSound).toHaveBeenLastCalledWith('tap');
    await waitFor(() => expect(getByRole('button', { name: 'Ankara', ...hidden })).toBeSelected());
    await user.press(getByRole('button', { name: 'İstanbul', ...hidden }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('İstanbul');
    expect(onSound).toHaveBeenLastCalledWith('select');
    expect(onHaptic).toHaveBeenLastCalledWith('tap');
    await waitFor(() => expect(queryByRole('button', { name: 'Ankara', ...hidden })).toBeNull());
    expect(getByRole('combobox')).toHaveAccessibilityValue({ text: 'İstanbul' });
  });

  it('dışarıdan yönetilen değer onaylanmadan değişmez; aynısını seçmek haber vermez', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(<Select label="City" options={options} value="Ankara" onChange={onChange} />);
    await user.press(getByRole('combobox'));
    await waitFor(() => expect(getByRole('button', { name: 'Ankara', ...hidden })).toBeTruthy());
    await user.press(getByRole('button', { name: 'Ankara', ...hidden }));
    expect(onChange).not.toHaveBeenCalled();
    expect(getByRole('combobox')).toHaveAccessibilityValue({ text: 'Ankara' });
  });

  it('seçim yokken yer tutucu, sonuç ve açıklama okunur', async () => {
    const { getByRole } = await render(<Select label="City" options={options} description="For the map" status="not-yet" message="Pick a city to go on." />);
    expect(getByRole('combobox')).toHaveAccessibilityValue({ text: 'Pick one' });
    expect(getByRole('combobox').props.accessibilityHint).toBe('For the map Pick a city to go on.');
  });

  it('kapalı seçenek seçilmez', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(<Select label="City" options={[{ value: 'a', label: 'Ankara', disabled: true }]} onChange={onChange} />);
    await user.press(getByRole('combobox'));
    await waitFor(() => expect(getByRole('button', { name: 'Ankara', ...hidden })).toBeDisabled());
    await user.press(getByRole('button', { name: 'Ankara', ...hidden }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it.each(['disabled', 'readOnly'] as const)('%s iken liste açılmaz', async (state) => {
    const { getByRole, queryByRole, onSound } = await render(<Select label="City" options={options} defaultValue="Ankara" {...{ [state]: true }} />);
    expect(getByRole('combobox')).toBeDisabled();
    await user.press(getByRole('combobox'));
    expect(onSound).not.toHaveBeenCalled();
    expect(queryByRole('button', { name: 'Ankara', ...hidden })).toBeNull();
  });

  it('boylar alan ölçeğiyle aynıdır', async () => {
    const { getAllByRole } = await render(<>{controlSizes.map((size) => <Select key={size} size={size} label={size} options={options} />)}</>);
    expect(getAllByRole('combobox').map((field) => StyleSheet.flatten(field.props.style).minHeight)).toEqual([32, 40, 48, 56, 64]);
  });
});
