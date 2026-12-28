import { AccessibilityInfo, Dimensions, StyleSheet, type ViewStyle } from 'react-native';
import { fireEvent } from '@testing-library/react-native';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { FilterBar, type FilterBarProps } from './FilterBar.tsx';

const adult = { audience: 'adult' } as const;
const filters: FilterBarProps['filters'] = [
  { id: 'class', label: 'Class', multiple: true, options: ['3A', '3B', '4A'].map((name) => ({ value: name, label: `Class ${name}` })) },
  { id: 'week', label: 'Week', options: [{ value: 'this', label: 'This week' }, { value: 'last', label: 'Last week' }] },
];
const bar = (props: Partial<FilterBarProps> = {}) => <FilterBar label="Filter reports" filters={filters} testID="bar" {...props} />;
const { filterBar, lineWidth } = getTokens({ audience: 'adult' });
const flat = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props['style'] as ViewStyle) as ViewStyle;
const wide = (width: number) => jest.spyOn(Dimensions, 'get').mockReturnValue({ width, height: 900, scale: 1, fontScale: 1 });

describe('FilterBar', () => {
  const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
  const focus = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent').mockImplementation(() => {});
  beforeEach(() => {
    say.mockClear();
    focus.mockClear();
    wide(1024);
  });
  afterEach(() => jest.mocked(Dimensions.get).mockRestore());

  it('çok seçimde liste açık kalır, seçilenler butonun üstünde yazar; seçim hemen uygulanır', async () => {
    const onChange = jest.fn();
    const { getByRole, play } = await render(bar({ onChange }), adult);
    await fireEvent.press(getByRole('button', { name: 'Class' }));
    await fireEvent.press(getByRole('checkbox', { name: 'Class 3A' }));
    await fireEvent.press(getByRole('checkbox', { name: 'Class 4A' }));
    expect(onChange.mock.calls.map(([value]) => value)).toEqual([{ class: ['3A'] }, { class: ['3A', '4A'] }]);
    getByRole('button', { name: 'Class: Class 3A, 1 more', hidden: true });
    expect(play.mock.calls).toEqual([['tap'], ['select'], ['select']]);
  });

  it('tek seçimde liste kapanır, seçili satıra yeniden basmak seçimi kaldırır', async () => {
    const onChange = jest.fn();
    const { getByRole, getByText } = await render(bar({ onChange, defaultValue: { week: ['last'] } }), adult);
    await fireEvent.press(getByRole('button', { name: 'Week: Last week' }));
    await fireEvent.press(getByText('Last week'));
    expect(onChange.mock.calls).toEqual([[{}]]);
  });

  it('"Clear all" hepsini boşaltır, imleç ilk süzgece geçer ve söylenir', async () => {
    const onChange = jest.fn();
    const { getByRole, queryByRole } = await render(bar({ onChange, defaultValue: { class: ['3A'], week: ['last'] } }), adult);
    await fireEvent.press(getByRole('button', { name: 'Clear all' }));
    expect(onChange).toHaveBeenLastCalledWith({});
    expect(focus).toHaveBeenCalledTimes(1);
    expect(say.mock.calls.map(([text]) => text)).toEqual(['All filters are clear.']);
    // Seçim yokken yeri durur ama okunmaz.
    expect(queryByRole('button', { name: 'Clear all' })).toBeNull();
  });

  it('dar kapta tek butona iner, bütün süzgeçler aynı paneldedir', async () => {
    wide(390);
    const onChange = jest.fn();
    const { getByRole, getAllByText } = await render(bar({ onChange, defaultValue: { week: ['last'] }, result: '4 reports' }), adult);
    await fireEvent.press(getByRole('button', { name: 'Filters: 1' }));
    // İki süzgecin arasını bir çizgi ayırır.
    expect(getByRole('heading', { name: 'Class' }).parent).not.toHaveStyle({ borderTopWidth: lineWidth.divider });
    expect(getByRole('heading', { name: 'Week' }).parent).toHaveStyle({ borderTopWidth: lineWidth.divider });
    await fireEvent.press(getByRole('checkbox', { name: 'Class 3B' }));
    expect(onChange).toHaveBeenLastCalledWith({ week: ['last'], class: ['3B'] });
    expect(getAllByText('4 reports', { includeHiddenElements: true }).length).toBeGreaterThan(0);
  });

  it('sonuçtan önceki boşluğu sonuncu süzgeç taşır: sonuç alt satıra inince satırın başından başlar', async () => {
    const { getByRole, getByText } = await render(bar({ result: '4 reports' }), adult);
    expect(flat(getByRole('button', { name: 'Class' })).marginEnd).toBe(0);
    expect(flat(getByRole('button', { name: 'Week' })).marginEnd).toBe(filterBar.resultGap - filterBar.gap);
    expect(flat(getByText('4 reports').parent!)).not.toHaveProperty('paddingStart');
  });

  it('kalan sonucu yalnızca seçimden sonra söyler', async () => {
    const { getByRole, getByText, update } = await render(bar({ result: '12 reports' }), adult);
    await update(bar({ result: '11 reports' }));
    expect(say).not.toHaveBeenCalled();
    await fireEvent.press(getByRole('button', { name: 'Week' }));
    await fireEvent.press(getByText('Last week'));
    await update(bar({ result: '4 reports' }));
    expect(say.mock.calls.map(([text]) => text)).toContain('4 reports');
  });
});
