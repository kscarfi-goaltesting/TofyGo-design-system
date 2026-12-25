import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { controlSizes } from '@ds/core';
import { AccessibilityInfo, StyleSheet, type HostInstance } from 'react-native';
import { createRef } from 'react';
import { render } from '../../test/render.tsx';
import { MultiSelect, type MultiSelectProps } from './MultiSelect.tsx';

const user = userEvent.setup();
const options = ['Reading', 'Listening', 'Speaking', 'Writing'].map((label) => ({ value: label.toLowerCase(), label }));
const many = ['Ankara', 'Iğdır', 'Isparta', 'İstanbul', 'Işık', 'Sivas', 'Bursa', 'Van', 'Muş', 'Ordu', 'Rize', 'Tokat', 'Uşak'].map((label) => ({ value: label, label }));
const hidden = { includeHiddenElements: true };
const pick = (props: Partial<MultiSelectProps> = {}) => <MultiSelect label="Skills" options={options} {...props} />;

describe('MultiSelect', () => {
  it('seçim paneli kapatmaz, sıra seçeneklerindir, alan ilkini ve kalanın sayısını söyler', async () => {
    const onChange = jest.fn();
    const { getByRole, getByText, queryByRole, play } = await render(pick({ onChange }));
    const field = getByRole('combobox', { name: 'Skills' });
    expect(field).toHaveAccessibilityValue({ text: 'Pick one or more' });
    await user.press(field);
    const row = (name: string) => getByRole('checkbox', { name, ...hidden });
    await waitFor(() => expect(row('Writing')).not.toBeChecked());
    await user.press(row('Writing'));
    await user.press(row('Reading'));
    await user.press(row('Speaking'));
    expect(onChange.mock.calls).toEqual([[['writing']], [['reading', 'writing']], [['reading', 'speaking', 'writing']]]);
    expect(play.mock.calls).toEqual([['tap'], ['select'], ['select'], ['select']]);
    expect(row('Reading')).toBeChecked();
    expect(getByText('3 picked', hidden)).toBeTruthy();
    await user.press(row('Reading'));
    expect(onChange).toHaveBeenLastCalledWith(['speaking', 'writing']);
    await user.press(getByRole('button', { name: 'Done', ...hidden }));
    await waitFor(() => expect(queryByRole('checkbox', hidden)).toBeNull());
    expect(getByRole('combobox')).toHaveAccessibilityValue({ text: 'Speaking, 1 more' });
    expect(getByText('+1')).toBeTruthy();
  });

  it('sınır dolunca kalanlar kapanır ve nedeni bir kez söylenir; seçilen yine bırakılır', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    const onChange = jest.fn();
    const { getByRole } = await render(pick({ max: 2, defaultValue: ['reading'], onChange }));
    await user.press(getByRole('combobox'));
    const row = (name: string) => getByRole('checkbox', { name, ...hidden });
    await waitFor(() => expect(row('Speaking')).toBeEnabled());
    expect(say).not.toHaveBeenCalled();
    await user.press(row('Speaking'));
    expect(say.mock.calls).toEqual([['You can pick up to 2.', { queue: true }]]);
    expect(row('Listening')).toBeDisabled();
    await user.press(row('Listening'));
    expect(onChange).toHaveBeenCalledTimes(1);
    await user.press(row('Reading'));
    expect(onChange).toHaveBeenLastCalledWith(['speaking']);
    expect(row('Listening')).toBeEnabled();
    say.mockRestore();
  });

  it('on ikiden çok seçenekte arama gelir; boş sonuç ne yapılacağını söyler', async () => {
    const onChange = jest.fn();
    const { getByLabelText, getByRole, getAllByRole, getByText, queryByRole } = await render(pick({ options: many, onChange }));
    await user.press(getByRole('combobox'));
    const search = await waitFor(() => getByLabelText('Search the list', hidden));
    await fireEvent.changeText(search, 'isi');
    await waitFor(() => expect(getAllByRole('checkbox', hidden)).toHaveLength(1));
    await user.press(getByRole('checkbox', { name: 'Işık', ...hidden }));
    expect(onChange).toHaveBeenCalledWith(['Işık']);
    await fireEvent.changeText(search, 'qqq');
    await waitFor(() => expect(getByText('No match. Try fewer letters.', hidden)).toBeTruthy());
    expect(queryByRole('checkbox', hidden)).toBeNull();
  });

  it('temizleyince seçim boşalır; kapalı seçenek seçili kalır, listede olmayan atılmaz', async () => {
    const onChange = jest.fn();
    const locked = options.map((option) => ({ ...option, disabled: option.value === 'reading' }));
    const { getByRole, queryByRole, update } = await render(pick({ options: locked, defaultValue: ['reading', 'writing'], onChange }));
    await user.press(getByRole('combobox'));
    await user.press(await waitFor(() => getByRole('button', { name: 'Clear', ...hidden })));
    expect(onChange).toHaveBeenCalledWith(['reading']);
    await waitFor(() => expect(queryByRole('button', { name: 'Clear', ...hidden })).toBeNull());
    await update(pick({ value: ['drawing', 'writing'], onChange }));
    expect(getByRole('combobox')).toHaveAccessibilityValue({ text: 'Writing' });
    await user.press(getByRole('checkbox', { name: 'Reading', ...hidden }));
    expect(onChange).toHaveBeenLastCalledWith(['drawing', 'reading', 'writing']);
    expect(getByRole('checkbox', { name: 'Reading', ...hidden })).not.toBeChecked();
  });

  it('beş boy da kontrol yüksekliğindedir, satırlar en az 48 pikseldir', async () => {
    const { getAllByRole, update, getByRole } = await render(<>{controlSizes.map((size) => <MultiSelect key={size} label={size} size={size} options={options} defaultValue={['reading', 'writing']} />)}</>, { audience: 'adult' });
    expect(getAllByRole('combobox').map((field) => StyleSheet.flatten(field.props.style).minHeight)).toEqual([32, 40, 48, 56, 64]);
    await update(pick({ size: 'xs' }));
    await user.press(getByRole('combobox'));
    await waitFor(() => expect(StyleSheet.flatten(getByRole('checkbox', { name: 'Reading', ...hidden }).props.style).minHeight).toBe(48));
  });

  it('kapalıyken ve seçeneği yokken açılmaz; salt okunurken seçimlerin hepsi yazar', async () => {
    const { getByRole, getByText, queryByRole, update } = await render(pick({ disabled: true, defaultValue: ['reading'] }));
    expect(getByRole('combobox')).toBeDisabled();
    await user.press(getByRole('combobox'));
    expect(queryByRole('checkbox', hidden)).toBeNull();
    await update(pick({ options: [] }));
    expect(getByRole('combobox')).toBeDisabled();
    await update(pick({ readOnly: true, value: ['reading', 'writing'] }));
    expect(getByRole('combobox')).toHaveAccessibilityValue({ text: 'Reading, Writing' });
    // Liste açılmadığı için sığmayan seçim kesilmez, alt satıra iner.
    expect(getByText('Reading, Writing').props['numberOfLines']).toBeUndefined();
  });

  it('ref ve testID alandadır; Türkçede metinler çevrilidir', async () => {
    const ref = createRef<HostInstance>();
    const { getByTestId, getByRole } = await render(pick({ ref, testID: 'skills', defaultValue: ['reading', 'writing', 'speaking'] }), { locale: 'tr' });
    expect(ref.current).toBeTruthy();
    expect(getByTestId('skills')).toBe(getByRole('combobox'));
    expect(getByRole('combobox')).toHaveAccessibilityValue({ text: 'Reading, 2 seçim daha' });
  });
});
