import { useState } from 'react';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { Dimensions, StyleSheet } from 'react-native';
import type { TestInstance } from 'test-renderer';
import { tableSizes, type TableColumn, type TableSort } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { Table } from './Table.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;
/** Öğenin içinde durduğu, bu roldeki en yakın kap. */
const up = (item: TestInstance, role: string) => {
  let box = item;
  while (box.props.role !== role) box = box.parent!;
  return box;
};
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
      const row = up(getByText(words), 'row');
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

  it('geniş kapta beklerken seçme sütununun yeri durur: yer tutucular başlıkların altındadır', async () => {
    const { getByRole, getByTestId } = await render(<Table {...base} rows={[]} selected={[]} onSelectedChange={() => {}} loading />, adult);
    await fireEvent(getByTestId('table'), 'layout', layout(900));
    const head = up(getByRole('checkbox', { name: 'Select all rows' }), 'row');
    const first = up(head, 'table').children[1] as TestInstance;
    expect(first.children).toHaveLength(head.children.length);
    expect(first.children[0]).toHaveStyle({ width: getTokens(adult).choice.box.sm });
  });

  it('dar kapta beklerken kartın kutusu, satırları ve üstteki satır yerindedir', async () => {
    const props = { ...base, sort: { column: 'name', direction: 'ascending' } as const, onSortChange: () => {}, selected: [], onSelectedChange: () => {} };
    const { getAllByTestId, getByRole, getByTestId, getByText, update } = await render(<Table {...props} rows={[]} loading />, adult);
    await fireEvent(getByTestId('table'), 'layout', layout(340));
    expect(getAllByTestId('waiting')).toHaveLength(4);
    const [waiting] = getAllByTestId('waiting');
    expect(getByRole('button', { name: 'Word list, ascending order' })).toBeTruthy();
    expect(getByRole('checkbox', { name: 'Select all rows' })).toBeDisabled();
    await update(<Table {...props} />);
    const card = up(getByText('Animals'), 'listitem');
    expect(card).toHaveStyle(StyleSheet.flatten(waiting!.props.style));
    expect(card.children).toHaveLength(waiting!.children.length);
  });

  it('beklerken yer tutucu, boşken cümle görünür', async () => {
    const { findByLabelText, getByText, update } = await render(<Table {...base} rows={[]} loading />, adult);
    // Yer tutucu bir saniye susar, sonra söyler.
    expect(await findByLabelText('Loading the table', {}, { timeout: 3000 })).toBeTruthy();
    await update(<Table {...base} rows={[]} />);
    expect(getByText('No rows yet.')).toBeTruthy();
  });

  it('dar kapta sıralanan tek sütun varsa liste açılmaz: başlıktaki buton durur, basınca yön döner', async () => {
    const One = () => {
      const [sort, setSort] = useState<TableSort>({ column: 'name', direction: 'ascending' });
      return <Table {...base} columns={columns.map((column) => ({ ...column, sortable: column.id === 'name' }))} sort={sort} onSortChange={setSort} />;
    };
    const { getByRole, getByTestId, queryByRole } = await render(<One />, adult);
    await fireEvent(getByTestId('table'), 'layout', layout(350));
    expect(queryByRole('combobox')).toBeNull();
    await user.press(getByRole('button', { name: 'Sort by Word list, Word list, ascending order' }));
    expect(getByRole('button', { name: 'Sort by Word list, Word list, descending order' })).toBeTruthy();
  });
});

describe('Table, dar kapta sıkı satır', () => {
  interface Child {
    id: string;
    name: string;
    words: string;
  }
  const children: Child[] = [
    { id: '1', name: 'Ada', words: 'island, seal' },
    { id: '2', name: 'Ceren', words: '' },
  ];
  const facts: TableColumn<Child>[] = [
    { id: 'name', header: 'Child', cell: (row) => row.name, primary: true, sortable: true },
    { id: 'task', header: 'Last task', cell: () => 'The blue boat', mark: (row) => (row.id === '2' ? { label: 'On its way', tone: 'correct' } : null) },
    { id: 'words', header: 'Words', cell: (row) => row.words, none: 'None', strong: true },
  ];
  const Lines = (props: { selects?: boolean; sorts?: boolean; loading?: boolean; rows?: Child[] }) => {
    const [selected, setSelected] = useState<string[]>([]);
    return (
      <Table
        testID="table"
        caption="Children"
        columns={facts}
        rows={props.rows ?? children}
        rowId={(row) => row.id}
        rowLabel={(row) => row.name}
        narrow="rows"
        loading={props.loading}
        {...(props.selects !== false && { selected, onSelectedChange: setSelected })}
        {...(props.sorts && { sort: { column: 'name', direction: 'ascending' }, onSortChange: () => {} })}
      />
    );
  };
  const show = async (width: number, props = {}) => {
    const screen = await render(<Lines {...props} />, adult);
    await fireEvent(screen.getByTestId('table'), 'layout', layout(width));
    return screen;
  };

  it('başlıkta hepsini seçen kutu ile sıralama butonunun dokunma alanları birbirine değmez', async () => {
    const { getByRole } = await show(342, { sorts: true });
    const { table, choice, size, offset } = getTokens(adult);
    const { left, right } = getByRole('checkbox', { name: 'Select all rows' }).props.hitSlop as { left: number; right: number };
    // Alan kartın kenarından başlar, 48 px sürer.
    expect([left, left + choice.box.md + right]).toEqual([table.padding, size.touch]);
    expect(table.gap - right).toBeGreaterThanOrEqual(offset.touch);
    expect(getByRole('button', { name: /Child/ })).toHaveStyle({ paddingStart: 0 });
  });

  it('satırın tamamı tek seçme kutusudur: adı, durumu ve bilgileri birlikte okunur, boş bilgi okunmaz', async () => {
    const { getByRole, getByText, queryByText } = await show(342);
    const ada = getByRole('checkbox', { name: 'Select Ada, Last task: The blue boat, Words: island, seal' });
    expect(getByRole('checkbox', { name: 'Select Ceren, On its way, Last task: The blue boat' })).toBeTruthy();
    expect(queryByText('None')).toBeNull();
    await user.press(ada);
    expect(getByRole('checkbox', { name: /^Select Ada/ })).toBeChecked();
    expect(getByText('1 row selected')).toBeTruthy();
    await user.press(getByRole('checkbox', { name: 'Select all rows' }));
    expect(getByText('2 rows selected')).toBeTruthy();
  });

  it('satır 72 px’tir, üstündeki çizgi buna dahildir; beklerken de aynı yer ayrılır', async () => {
    const { getByRole, getAllByTestId, update } = await show(342);
    const height = (item: TestInstance) => {
      const { minHeight, borderTopWidth = 0 } = StyleSheet.flatten(item.props.style);
      return [minHeight, borderTopWidth];
    };
    const row = getByRole('checkbox', { name: /^Select Ada/ });
    expect(height(row)[0]! + height(up(row, 'listitem'))[1]!).toBe(72);
    await update(<Lines rows={[]} loading />);
    // Yer tutucunun kutusu çizgisini içinde taşır.
    for (const waiting of getAllByTestId('waiting')) expect(height(waiting)).toEqual([72, 1]);
  });

  it('seçme yoksa satır yalnızca okunur', async () => {
    const { getByLabelText, queryAllByRole } = await show(342, { selects: false });
    expect(getByLabelText('Ada, Last task: The blue boat, Words: island, seal')).toHaveProp('accessible', true);
    expect(queryAllByRole('checkbox')).toHaveLength(0);
  });

  it('geniş kapta durum değerin yanındadır, boş hücrede `none` yazar', async () => {
    const { getByText } = await show(900);
    const cell = up(getByText('On its way'), 'cell');
    expect(up(getByText('None'), 'row')).toBe(up(cell, 'row'));
    expect(getByText('None')).toHaveStyle({ color: getTokens(adult).table.soft });
  });
});
