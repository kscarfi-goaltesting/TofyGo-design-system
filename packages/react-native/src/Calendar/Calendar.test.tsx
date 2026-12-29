import { Dimensions, StyleSheet } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { today } from '@ds/core';
import { render } from '../../test/render.tsx';
import { Calendar, type CalendarProps } from './Calendar.tsx';

const user = userEvent.setup();
const show = async (width: number, props: Partial<CalendarProps> = {}) => {
  const screen = await render(<Calendar label="Report day" testID="calendar" defaultValue="2026-12-31" {...props} />, { audience: 'adult' });
  await fireEvent(screen.getByTestId('calendar'), 'layout', { nativeEvent: { layout: { width, height: 400, x: 0, y: 0 } } });
  return screen;
};

describe('Calendar', () => {
  it('geniş kapta ay ızgarasıdır, basılan gün seçilir', async () => {
    const onChange = jest.fn();
    const { getByRole, getByText, queryByRole, play } = await show(400, { onChange });
    expect(getByText('Mon', { includeHiddenElements: true })).toBeOnTheScreen();
    expect(queryByRole('radio')).toBeNull();
    await user.press(getByRole('button', { name: 'Monday, December 21, 2026' }));
    expect(onChange).toHaveBeenCalledWith('2026-12-21');
    expect(play).toHaveBeenLastCalledWith('select');
    expect(getByRole('button', { name: 'Monday, December 21, 2026' })).toBeSelected();
  });

  it('oklar ayı değiştirir ve sınırda durur', async () => {
    const { getByRole } = await show(400, { max: '2027-01-10' });
    await user.press(getByRole('button', { name: 'Next month' }));
    expect(getByRole('button', { name: 'Month: January' })).toBeOnTheScreen();
    expect(getByRole('button', { name: 'Year: 2027' })).toBeOnTheScreen();
    expect(getByRole('button', { name: 'Next month' })).toBeDisabled();
    expect(getByRole('button', { name: 'Monday, January 11, 2027' })).toBeDisabled();
  });

  it('360 px telefonda da yedi sütundur: kutular iç boşluğa taşar', async () => {
    const { getByText, queryByRole } = await show(312);
    expect(getByText('Mon', { includeHiddenElements: true })).toBeOnTheScreen();
    expect(queryByRole('radio')).toBeNull();
  });

  it.each([
    [400, 56],
    [342, 49],
    [312, 48],
  ])('`lg` kutusu dar kapta eniyle birlikte kısalır (%i px)', async (width, height) => {
    const { getByRole } = await show(width, { size: 'lg' });
    const { minHeight } = StyleSheet.flatten(getByRole('button', { name: 'Thursday, December 31, 2026' }).props.style);
    expect(Math.round(minHeight as number)).toBe(height);
  });

  it('iki kat yazıda gün adı kısaltılmaz, yedisi birlikte küçülür', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 360, height: 800, scale: 3, fontScale: 2 });
    const { getByText } = await show(312);
    const sizes = ['Mon', 'Tue', 'Wed', 'Sun'].map((name): number => StyleSheet.flatten(getByText(name, { includeHiddenElements: true }).props.style).fontSize);
    expect(new Set(sizes).size).toBe(1);
    // Kutu 48 px, en geniş ad yazı boyunun 2,2 katı.
    expect(sizes[0]! * 2 * 2.2).toBeCloseTo(48);
    jest.restoreAllMocks();
  });

  it.each([
    [1, { top: 10, right: 3 }],
    [2, { top: 2, alignSelf: 'center' }],
  ] as const)('dar kapta sayı ve ad yastığın içindedir, nokta sayıya değmez (yazı %i kat)', async (fontScale, spot) => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 320, height: 800, scale: 3, fontScale });
    const { root, getByRole, getAllByText } = await show(272, { defaultValue: null });
    const shown = (text: string): number => StyleSheet.flatten(getAllByText(text, { includeHiddenElements: true })[0]!.props.style).fontSize * fontScale;
    // Kutu 48 px. İki haneli sayı yazı boyunun 1,65, en geniş ad 2,2 katı yer ister; ad bugünün çerçevesinin de içindedir.
    expect(Math.round(shown('30') * 1.65)).toBeLessThanOrEqual(48);
    expect(Math.round(shown('Wed') * 2.2)).toBeLessThanOrEqual(40);
    const dots = root!.queryAll(({ props }) => StyleSheet.flatten(props.style)?.width === 4);
    expect(dots).toHaveLength(1);
    expect(dots[0]).toHaveStyle(spot);
    // Nokta üste çıkınca yazı da o kadar iner, kutu onunla uzar.
    expect(getByRole('button', { name: /, Today$/ })).toHaveStyle({ paddingVertical: fontScale === 2 ? 8 : 0 });
    jest.restoreAllMocks();
  });

  it('bugünün kelimesi hücrede değil adındadır', async () => {
    const { getByRole, queryByText } = await show(400, { defaultValue: null });
    expect(getByRole('button', { name: /, Today$/ })).toHaveTextContent(String(Number(today().slice(8))));
    expect(queryByText(/Today/)).toBeNull();
  });

  it('geniş kapta ay ve yıl başlıktan seçilir, seçince günlere döner', async () => {
    const onChange = jest.fn();
    const { getByRole, queryByRole } = await show(400, { onChange });
    await user.press(getByRole('button', { name: 'Year: 2026' }));
    expect(getByRole('button', { name: 'Year: 2026' })).toBeExpanded();
    expect(queryByRole('button', { name: 'Thursday, December 31, 2026' })).toBeNull();
    await user.press(getByRole('button', { name: '2024' }));
    await user.press(getByRole('button', { name: 'Month: December' }));
    await user.press(getByRole('button', { name: 'February 2024' }));
    expect(getByRole('button', { name: 'Thursday, February 29, 2024' })).toBeOnTheScreen();
    expect(getByRole('button', { name: 'Month: February' })).toBeCollapsed();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('dar kapta yıl, ay ve gün ayrı seçilir', async () => {
    const onChange = jest.fn();
    const { getByRole, getByText, getAllByText } = await show(303, { onChange });
    expect(getByRole('button', { name: 'Thursday, December 31, 2026' })).toHaveTextContent('31');
    expect(getAllByText('Thu', { includeHiddenElements: true })).toHaveLength(5);
    await user.press(getByRole('radio', { name: 'Year' }));
    await user.press(getByRole('button', { name: '2027' }));
    await user.press(getByRole('button', { name: 'February 2027' }));
    expect(onChange).not.toHaveBeenCalled();
    await user.press(getByRole('button', { name: 'Saturday, February 27, 2027' }));
    expect(onChange).toHaveBeenCalledWith('2027-02-27');
    expect(getByText('Saturday, February 27, 2027')).toBeOnTheScreen();
  });

  it('seçilemeyen gün seçilmez, nedeni yazar', async () => {
    const onChange = jest.fn();
    const { getByRole, getByText } = await show(400, { onChange, isUnavailable: (day) => day === '2026-12-18' });
    const day = getByRole('button', { name: 'Friday, December 18, 2026' });
    expect(day).toBeDisabled();
    await fireEvent.press(day);
    expect(onChange).not.toHaveBeenCalled();
    expect(getByText('This day is not available.')).toBeOnTheScreen();
  });
});
