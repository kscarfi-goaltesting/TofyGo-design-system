import { Dimensions, ScrollView, StyleSheet } from 'react-native';
import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { resetWarnings } from '@ds/core';
import { render } from '../../test/render.tsx';
import { DateRangePicker, type DateRangePickerProps } from './DateRangePicker.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;
const hidden = { includeHiddenElements: true };
const december = { start: '2026-12-01', end: '2026-12-23' };
const picker = (props: Partial<DateRangePickerProps> = {}) => <DateRangePicker label="Report days" defaultValue={december} {...props} />;

describe('DateRangePicker', () => {
  it('iki basış bir aralıktır, ters sıra düzelir; panel açık kalır ve gün sayısı yazar', async () => {
    const onChange = jest.fn();
    const { getByRole, getByText, queryByText } = await render(picker({ onChange }), adult);
    const field = getByRole('combobox');
    expect(field).toHaveProp('accessibilityValue', { text: 'Dec 1 to Dec 23, 2026' });
    await user.press(field);
    await waitFor(() => expect(getByText('23 days', hidden)).toBeTruthy());
    await user.press(getByRole('button', { name: 'Monday, December 14, 2026', ...hidden }));
    expect(onChange).not.toHaveBeenCalled();
    expect(getByText('Now pick the last day.', hidden)).toBeTruthy();
    await user.press(getByRole('button', { name: 'Thursday, December 10, 2026', ...hidden }));
    expect(onChange.mock.calls).toEqual([[{ start: '2026-12-10', end: '2026-12-14' }]]);
    expect(getByText('5 days', hidden)).toBeTruthy();
    expect(getByRole('button', { name: 'Thursday, December 10, 2026, First day', ...hidden })).toBeSelected();
    await user.press(getByRole('button', { name: 'Done', ...hidden }));
    await waitFor(() => expect(queryByText('December 2026', hidden)).toBeNull());
    expect(getByText('Dec 10 to Dec 14, 2026')).toBeTruthy();
  });

  it('yarım seçim paneli kapatınca bırakılır', async () => {
    const onChange = jest.fn();
    const { getByRole, getByText, queryByText } = await render(picker({ onChange }), adult);
    await user.press(getByRole('combobox'));
    await user.press(getByRole('button', { name: 'Thursday, December 10, 2026', ...hidden }));
    await user.press(getByRole('button', { name: 'Done', ...hidden }));
    await waitFor(() => expect(queryByText('December 2026', hidden)).toBeNull());
    expect(onChange).not.toHaveBeenCalled();
    await user.press(getByRole('combobox'));
    await waitFor(() => expect(getByText('23 days', hidden)).toBeTruthy());
  });

  it('hazır aralık seçince panel kapanır, sınırın dışındaki kapalıdır; silmek paneli kapatmaz', async () => {
    const onChange = jest.fn();
    const presets = [
      { label: 'Last week', value: { start: '2026-12-14', end: '2026-12-20' } },
      { label: 'First term', value: { start: '2026-09-14', end: '2027-01-15' } },
    ];
    const { getByRole, getByLabelText, getByText, queryByText } = await render(picker({ onChange, presets, min: '2026-12-01' }), adult);
    await user.press(getByRole('combobox'));
    expect(getByRole('button', { name: 'First term', ...hidden })).toBeDisabled();
    // Kaydırma yoktur: sığmayan alt satıra iner.
    expect(StyleSheet.flatten(getByLabelText('Quick picks', hidden).props.style).flexWrap).toBe('wrap');
    await user.press(getByRole('button', { name: 'Last week', ...hidden }));
    expect(onChange.mock.calls).toEqual([[{ start: '2026-12-14', end: '2026-12-20' }]]);
    await waitFor(() => expect(queryByText('December 2026', hidden)).toBeNull());
    await user.press(getByRole('combobox'));
    await user.press(getByRole('button', { name: 'Clear the dates', ...hidden }));
    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(getByText('Pick the first day.', hidden)).toBeTruthy();
  });

  it('seçilemeyen gün seçilmez ve nedeni yazar; sınırın dışına geçilmez', async () => {
    const onChange = jest.fn();
    const { getByRole, getByText } = await render(picker({ onChange, min: '2026-12-01', max: '2027-01-31', isUnavailable: (day) => day === '2026-12-05' }), adult);
    await user.press(getByRole('combobox'));
    const saturday = getByRole('button', { name: 'Saturday, December 5, 2026', ...hidden });
    expect(StyleSheet.flatten(getByText('5', hidden).props.style).textDecorationLine).toBeUndefined();
    await user.press(saturday);
    expect(getByText('This day is not available.', hidden)).toBeTruthy();
    expect(onChange).not.toHaveBeenCalled();
    expect(getByRole('button', { name: 'Previous month', ...hidden })).toBeDisabled();
    await user.press(getByRole('button', { name: 'Next month', ...hidden }));
    expect(getByText('January 2027', hidden)).toBeTruthy();
    expect(getByRole('button', { name: 'Next month', ...hidden })).toBeDisabled();
  });

  it('Türkçede hafta pazartesi başlar, boş alan iki ucu söyler', async () => {
    const { getByRole, getAllByText, getByText } = await render(picker({ defaultValue: null, min: '2026-12-01', max: '2026-12-31' }), { ...adult, locale: 'tr' });
    expect(getByText('İlk gün ile son gün arası')).toBeTruthy();
    await user.press(getByRole('combobox'));
    expect(getByText('Pzt', hidden)).toBeTruthy();
    expect(getAllByText(/^(Pzt|Sal|Çar|Per|Cum|Cmt|Paz)$/, hidden)[0]).toHaveTextContent('Pzt');
  });

  it('iki kat yazıda iki haneli sayı kutusundan geniş değildir: günü Calendar gibi çizer', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 360, height: 800, scale: 3, fontScale: 2 });
    const { getByRole, getAllByText } = await render(picker(), adult);
    await user.press(getByRole('combobox'));
    for (const day of ['10', '23']) {
      const { fontSize } = StyleSheet.flatten(getAllByText(day, hidden)[0]!.props.style) as { fontSize: number };
      // Kutu 48 px, iki haneli kalın sayı yazı boyunun 1,65 katı yer ister.
      expect(fontSize * 2 * 1.65).toBeLessThanOrEqual(48.01);
    }
    window.mockRestore();
  });

  it('gün kutusu 48 px’tir; kapalı ve salt okunur alan açılmaz; çocuk ekranında uyarır', async () => {
    const { getByRole, queryByText, update } = await render(picker(), adult);
    await user.press(getByRole('combobox'));
    expect(StyleSheet.flatten(getByRole('button', { name: 'Thursday, December 10, 2026', ...hidden }).props.style).minHeight).toBe(48);
    await update(picker({ disabled: true }));
    expect(getByRole('combobox')).toBeDisabled();
    await update(picker({ readOnly: true }));
    await user.press(getByRole('combobox'));
    expect(queryByText('December 2026', hidden)).toBeNull();
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    await render(picker());
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('DateRangePicker yetişkin içindir'));
    warn.mockRestore();
  });

  it('alçak ekranda panel başlangıç gününü göstererek açılır', async () => {
    type Box = { scrollTo: (to: object) => void; measureInWindow: (done: (x: number, y: number, width: number, height: number) => void) => void };
    const scrollTo = jest.spyOn(ScrollView.prototype as unknown as Box, 'scrollTo').mockImplementation(() => {});
    // Sahte ölçü bütün kutularda ortaktır: kayan kutu ile gün, kaydırma işlevinden ayrılır.
    const measure = jest.spyOn(ScrollView.prototype as unknown as Box, 'measureInWindow').mockImplementation(function (this: object, done) {
      if ('scrollTo' in this) done(0, 100, 375, 200);
      else done(0, 500, 48, 48);
    });
    const { container, getByRole } = await render(picker({ defaultValue: { start: '2026-12-28', end: '2026-12-30' } }), adult);
    await user.press(getByRole('combobox'));
    await fireEvent(container.queryAll((node) => node.type === 'RCTScrollView')[0]!, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 375, height: 200 } } });
    // Panelin 100-300 arası görünür, gün 500-548 arasındadır: ortaya gelir.
    expect(scrollTo).toHaveBeenLastCalledWith({ y: 324, animated: false });
    scrollTo.mockRestore();
    measure.mockRestore();
  });
});
