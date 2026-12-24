import { useState } from 'react';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { Dimensions, StyleSheet } from 'react-native';
import type { TestInstance } from 'test-renderer';
import { tableSizes, type TableColumn, type TableSort } from '@tofygo/core';
import { getTokens } from '@tofygo/tokens/native';
import { render } from '../../test/render.tsx';
import { Table } from './Table.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;
const layout = (width: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: 400 } } });
interface List {
  id: string;
  name: string;
  words: number;
}
const lists: List[] = [
  { id: 'a', name: 'Animals', words: 24 },
  { id: 'b', name: 'Food', words: 18 },
];
const columns: TableColumn<List>[] = [
  { id: 'name', header: 'Word list', cell: (row) => row.name, primary: true, sortable: true },
  { id: 'words', header: 'Words', cell: (row) => row.words, align: 'end', sortable: true },
];
const base = { testID: 'table', caption: 'Word lists', columns, rows: lists, rowId: (row: List) => row.id, rowLabel: (row: List) => row.name };

const App = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const [sort, setSort] = useState<TableSort | null>({ column: 'name', direction: 'ascending' });
  return <Table {...base} selected={selected} onSelectedChange={setSelected} sort={sort} onSortChange={setSort} />;
};

describe('Table', () => {
  it('geniş kapta başlıktan sıralanır, satırlar seçilir', async () => {
    const { getByRole, getByTestId, getByText } = await render(<App />, adult);
    await fireEvent(getByTestId('table'), 'layout', layout(900));
    await user.press(getByRole('button', { name: 'Sort by Word list, Word list, ascending order' }));
    expect(getByRole('button', { name: 'Sort by Word list, Word list, descending order' })).toBeTruthy();
    await user.press(getByRole('checkbox', { name: 'Select Food' }));
    expect(getByText('1 row selected')).toBeTruthy();
    expect(getByRole('checkbox', { name: 'Select all rows' })).toBePartiallyChecked();
    await user.press(getByRole('checkbox', { name: 'Select all rows' }));
    expect(getByText('2 rows selected')).toBeTruthy();
  });

  it.each(tableSizes)('%s boyunda rozet satırı uzatmadan sığar', async (size) => {
    const { getByText, getByTestId } = await render(<Table {...base} size={size} />, adult);
    await fireEvent(getByTestId('table'), 'layout', layout(900));
    const token = getTokens(adult);
    for (const words of ['Word list', 'Animals']) {
      let row = getByText(words).parent!;
      while (row.props.role !== 'row') row = row.parent!;
      const { minHeight, paddingVertical, paddingTop = paddingVertical, borderTopWidth = 0 } = StyleSheet.flatten(row.props.style);
      expect(minHeight).toBe({ xs: 40, sm: 48, md: 56 }[size]);
      expect(paddingTop + paddingVertical + borderTopWidth + token.badge.height.md).toBeLessThanOrEqual(minHeight);
    }
  });

  it('dar kapta kart listesidir, sütun adı değerin yanındadır', async () => {
    const { getByTestId, getAllByText, getByText, queryByRole } = await render(<App />, adult);
    await fireEvent(getByTestId('table'), 'layout', layout(340));
    expect(getAllByText('Words')).toHaveLength(2);
    expect(getByText('Animals')).toBeTruthy();
    expect(queryByRole('button', { name: 'Sort by Words' })).toBeNull();
  });

  it.each([
    [1, 180],
    [2, 360],
  ])('kartların üstünde hepsini seçme ile sıralama tek satırdadır; yazı %s kat büyüyünce sıralama %s px ister, sığmazsa alta iner', async (fontScale, wanted) => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });
    const { getByRole, getByTestId } = await render(<App />, adult);
    await fireEvent(getByTestId('table'), 'layout', layout(342));
    expect(getByTestId('tools')).toHaveStyle({ flexDirection: 'row', flexWrap: 'wrap', columnGap: 16 });
    const [all, order] = (getByTestId('tools').children as TestInstance[]).map((part) => StyleSheet.flatten(part.props.style));
    // Kutunun sütunu kartların kutusuyla aynı yerde başlar: kartın 16 px iç payı ve 2 px kenarı.
    expect(all).toMatchObject({ width: 48, height: 48, marginStart: 18 });
    expect(order).toMatchObject({ width: wanted, flexGrow: 1, flexShrink: 0, maxWidth: '100%' });
    // Yazıları görünmez ama ekran okuyucu ikisini de söyler.
    await user.press(getByRole('checkbox', { name: 'Select all rows' }));
    expect(getByRole('checkbox', { name: 'Select Food' })).toBeChecked();
    await user.press(getByRole('button', { name: 'Word list, ascending order' }));
    expect(getByRole('button', { name: 'Word list, descending order' })).toBeTruthy();
    expect(getByRole('combobox', { name: 'Sort by' })).toHaveAccessibilityValue({ text: 'Word list' });
    jest.restoreAllMocks();
  });

  it('beklerken yer tutucu, boşken cümle görünür', async () => {
    const { findByLabelText, getByText, update } = await render(<Table {...base} rows={[]} loading />, adult);
    // Yer tutucu bir saniye susar, sonra söyler.
    expect(await findByLabelText('Loading the table', {}, { timeout: 3000 })).toBeTruthy();
    await update(<Table {...base} rows={[]} />);
    expect(getByText('No rows yet.')).toBeTruthy();
  });
});
