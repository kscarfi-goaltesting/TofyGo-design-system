import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { controlSizes, resetWarnings } from '@tofygo/core';
import { ScrollView, StyleSheet } from 'react-native';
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

  it('uzun liste seçili satırdan açılır, panel kısalınca yerini korur', async () => {
    const many = Array.from({ length: 40 }, (_, index) => ({ value: `${index}`, label: `City ${index}` }));
    const scrollTo = jest.spyOn(ScrollView.prototype as unknown as { scrollTo: (to: object) => void }, 'scrollTo');
    const { getByRole, container } = await render(<Select label="City" options={many} defaultValue="30" />);
    await user.press(getByRole('combobox'));
    const row = await waitFor(() => getByRole('button', { name: 'City 30', ...hidden }));
    await fireEvent(row.parent!, 'layout', { nativeEvent: { layout: { x: 0, y: 1440, width: 300, height: 48 } } });
    await fireEvent(container.queryAll((node) => node.type === 'RCTScrollView')[0]!, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 300, height: 600 } } });
    expect(scrollTo).toHaveBeenLastCalledWith({ y: 1392, animated: false });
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

  it('elliden çok seçenekte geliştiriciye Combobox önerir', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const many = (count: number) => Array.from({ length: count }, (_, index) => ({ value: String(index), label: `Class ${index}` }));
    const { update } = await render(<Select label="Class" options={many(50)} />);
    expect(warn).not.toHaveBeenCalled();
    await update(<Select label="Class" options={many(51)} />);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.lastCall![0]).toContain('Combobox');
    warn.mockRestore();
  });
});
