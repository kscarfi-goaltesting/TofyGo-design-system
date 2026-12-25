import { AccessibilityInfo, Keyboard, Platform, StyleSheet, TextInput } from 'react-native';
import { act, fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Combobox } from './Combobox.tsx';

const user = userEvent.setup();
const options = ['Ankara', 'Isparta', 'İstanbul', 'Işık'].map((label) => ({ value: label, label }));
const hidden = { includeHiddenElements: true };

describe('Combobox', () => {
  it('basınca aramalı panel açılır; yazdıkça süzer, seçince kapanır', async () => {
    const onChange = jest.fn();
    const { getByRole, getByLabelText, queryByRole, queryByLabelText, play } = await render(<Combobox label="City" options={options} onChange={onChange} />);
    await user.press(getByRole('combobox', { name: 'City' }));
    expect(play).toHaveBeenLastCalledWith('tap');
    await waitFor(() => expect(getByRole('searchbox', hidden)).toBeTruthy());
    await user.type(getByRole('searchbox', hidden), 'ank');
    expect(getByLabelText('Ankara', hidden)).toBeTruthy();
    expect(queryByLabelText('Isparta', hidden)).toBeNull();
    await user.press(getByRole('button', { name: 'Ankara', ...hidden }));
    expect(onChange).toHaveBeenCalledWith('Ankara');
    expect(play).toHaveBeenLastCalledWith('select');
    await waitFor(() => expect(queryByRole('searchbox', hidden)).toBeNull());
    expect(getByRole('combobox')).toHaveAccessibilityValue({ text: 'Ankara' });
  });

  it.each([
    ['ışık', 'Işık'],
    ['isik', 'Işık'],
    ['İstanbul', 'İstanbul'],
    ['istanbul', 'İstanbul'],
  ])('Türkçe harfi tanır: "%s" yazan %s sonucunu bulur', async (text, name) => {
    const { getByRole, getAllByRole } = await render(<Combobox label="City" options={options} />);
    await user.press(getByRole('combobox'));
    await waitFor(() => expect(getByRole('searchbox', hidden)).toBeTruthy());
    await user.type(getByRole('searchbox', hidden), text);
    const rows = getAllByRole('button', hidden).map((row) => row.props['aria-label'] ?? row.props.accessibilityLabel);
    expect(rows.filter((row) => options.some((option) => option.label === row))).toEqual([name]);
  });

  it.each(['xs', 'sm', 'md', 'lg'] as const)('oka dokunmak temizlemez: %s boyda iki dokunma yeri arasında 8 dp var', async (size) => {
    const { getByRole } = await render(<Combobox label="City" options={options} defaultValue="Ankara" size={size} />);
    const clear = getByRole('button', { name: 'Clear' });
    const holder = clear.parent!;
    const [button, around, box] = [clear, holder, holder.parent!].map(({ props }) => StyleSheet.flatten(props.style as object) as { marginEnd: number; gap: number });
    expect(box!.gap + around!.marginEnd + button!.marginEnd - (clear.props.hitSlop as { right: number }).right).toBeGreaterThanOrEqual(8);
  });

  it('panel ekrana gelince imleç aramaya girer; daha önce istenen klavye Android’de açılmaz', async () => {
    const { focus } = (TextInput as unknown as { prototype: { focus: jest.Mock } }).prototype;
    focus.mockClear();
    const { container, getByRole } = await render(<Combobox label="City" options={options} />);
    await user.press(getByRole('combobox'));
    await waitFor(() => expect(getByRole('searchbox', hidden)).toBeTruthy());
    await new Promise((done) => setTimeout(done, 50));
    expect(focus).not.toHaveBeenCalled();
    await fireEvent(container.queryAll((node) => node.type === 'Modal')[0]!, 'show');
    await waitFor(() => expect(focus).toHaveBeenCalledTimes(1));
  });

  it.each([
    ['klavye ikinci istekte gelince durur', 2, 2],
    ['klavye hiç gelmezse üçten fazla istemez', Infinity, 3],
  ])('Android pencereye odağı geç verirse klavyeyi yeniden ister: %s', async (_name, comesAt, asked) => {
    const { focus } = (TextInput as unknown as { prototype: { focus: jest.Mock } }).prototype;
    focus.mockClear();
    jest.useFakeTimers();
    const platform = jest.replaceProperty(Platform, 'OS', 'android');
    const visible = jest.spyOn(Keyboard, 'isVisible').mockImplementation(() => focus.mock.calls.length >= comesAt);
    const { container, getByRole } = await render(<Combobox label="City" options={options} />);
    await fireEvent.press(getByRole('combobox'));
    await act(() => jest.advanceTimersByTimeAsync(1000));
    expect(focus).not.toHaveBeenCalled();
    await fireEvent(container.queryAll((node) => node.type === 'Modal')[0]!, 'show');
    await act(() => jest.advanceTimersByTimeAsync(5000));
    expect(focus).toHaveBeenCalledTimes(asked);
    platform.restore();
    visible.mockRestore();
    jest.useRealTimers();
  });

  it('temizleme butonu seçimi siler ve paneli açmaz; buton kalkınca okuyucunun imleci alana geçer', async () => {
    const onChange = jest.fn();
    const focus = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent').mockImplementation(() => {});
    const { getByRole, queryByRole } = await render(<Combobox label="City" options={options} defaultValue="Ankara" onChange={onChange} />);
    await user.press(getByRole('button', { name: 'Clear' }));
    expect(onChange).toHaveBeenCalledWith(null);
    expect(queryByRole('button', { name: 'Clear' })).toBeNull();
    expect(queryByRole('searchbox', hidden)).toBeNull();
    expect((focus.mock.lastCall![0] as unknown as { props: { role?: string } }).props.role).toBe('combobox');
    focus.mockRestore();
  });

  it('sonuç yokken ne yapılacağını söyler', async () => {
    const { getByRole, getByText } = await render(<Combobox label="City" options={options} emptyMessage="No match. Try the first letter." />);
    await user.press(getByRole('combobox'));
    await waitFor(() => expect(getByRole('searchbox', hidden)).toBeTruthy());
    await user.type(getByRole('searchbox', hidden), 'zz');
    expect(getByText('No match. Try the first letter.', hidden)).toBeTruthy();
  });

  it('sunucudan gelen listeyi süzmez ve seçilenin adını unutmaz', async () => {
    const onSearch = jest.fn();
    const hill = { value: 'hill', label: 'Hill School' };
    const river = { value: 'river', label: 'River School' };
    const { getByRole, getByLabelText, update } = await render(<Combobox label="School" options={[hill]} defaultValue="hill" onSearch={onSearch} />);
    await user.press(getByRole('combobox'));
    await waitFor(() => expect(getByRole('searchbox', hidden)).toBeTruthy());
    await user.type(getByRole('searchbox', hidden), 'x');
    expect(onSearch).toHaveBeenLastCalledWith('x');
    await update(<Combobox label="School" options={[river]} defaultValue="hill" onSearch={onSearch} />);
    expect(getByLabelText('River School', hidden)).toBeTruthy();
    expect(getByRole('combobox', hidden)).toHaveAccessibilityValue({ text: 'Hill School' });
  });

  it.each(['disabled', 'readOnly'] as const)('%s iken açılmaz ve temizlenmez', async (state) => {
    const { getByRole, queryByRole } = await render(<Combobox label="City" options={options} defaultValue="Ankara" {...{ [state]: true }} />);
    await user.press(getByRole('combobox'));
    expect(queryByRole('searchbox', hidden)).toBeNull();
    expect(queryByRole('button', { name: 'Clear' })).toBeNull();
  });

  it('bin seçenekte yüz satır çizilir; sonu yazmaya devam etmeyi söyler', async () => {
    const many = Array.from({ length: 1000 }, (_, index) => ({ value: String(index), label: `City ${index}` }));
    const { getByRole, getAllByLabelText, getByText, queryByText } = await render(<Combobox label="City" options={many} />);
    await user.press(getByRole('combobox', { name: 'City' }));
    await waitFor(() => expect(getByRole('searchbox', hidden)).toBeTruthy());
    expect(getAllByLabelText(/^City \d+$/, hidden)).toHaveLength(100);
    expect(getByText('Keep typing to see more.', hidden)).toBeTruthy();
    await fireEvent.changeText(getByRole('searchbox', hidden), 'city 999');
    expect(getAllByLabelText(/^City \d+$/, hidden)).toHaveLength(1);
    expect(queryByText('Keep typing to see more.', hidden)).toBeNull();
  });
});
