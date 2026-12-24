import { useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { tableSizes, type TableColumn, type TableSort } from '@tofygo/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Badge } from '../Badge/Badge.tsx';
import { Table } from './Table.tsx';

const adult = { audience: 'adult' } as const;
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
  { id: 'level', header: 'Level', cell: () => 'Easy' },
];
const base = { caption: 'Word lists', columns, rows: lists, rowId: (row: List) => row.id, rowLabel: (row: List) => row.name };

const App = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const [sort, setSort] = useState<TableSort | null>({ column: 'name', direction: 'ascending' });
  return <Table {...base} selected={selected} onSelectedChange={setSelected} sort={sort} onSortChange={setSort} />;
};

describe('Table', () => {
  beforeEach(() => page.viewport(1000, 800));
  afterEach(() => page.viewport(390, 800));

  it('geniş kapta gerçek tablodur: adı, sütun ve satır başlıkları vardır', async () => {
    const { getByRole, container } = await render(<Table {...base} />, adult);
    await expect.element(getByRole('table', { name: 'Word lists' })).toBeVisible();
    expect(getByRole('columnheader').elements().map((cell) => cell.textContent)).toEqual(['Word list', 'Words', 'Level']);
    expect(getByRole('rowheader').elements().map((cell) => cell.textContent)).toEqual(['Animals', 'Food']);
    await expectNoAxeProblems(container);
  });

  it.each(tableSizes.flatMap((size) => [false, true].map((selects) => [size, selects] as const)))('%s boyunda satır, rozet varken de token’daki yüksekliktedir (seçme: %s)', async (size, selects) => {
    const withBadge = columns.map((column) => (column.id === 'level' ? { ...column, cell: () => <Badge tone="correct">Easy</Badge> } : column));
    const { container } = await render(<Table {...base} size={size} columns={withBadge} {...(selects && { selected: [], onSelectedChange: () => {} })} />, adult);
    const wanted = parseFloat(getComputedStyle(container.querySelector('.tg-table')!).getPropertyValue(`--tg-table-row-${size}`));
    expect(wanted).toBe({ xs: 40, sm: 48, md: 56 }[size]);
    expect([...container.querySelectorAll('tr')].map((row) => row.getBoundingClientRect().height)).toEqual([wanted, wanted, wanted]);
  });

  it('başlığa basınca sıralama değişir, aynı başlıkta ters döner ve duyurulur', async () => {
    const { getByRole, getByText, container } = await render(<App />, adult);
    const header = getByRole('columnheader', { name: 'Sort by Word list' });
    await expect.element(header).toHaveAttribute('aria-sort', 'ascending');
    await userEvent.click(getByRole('button', { name: 'Sort by Word list' }));
    await expect.element(header).toHaveAttribute('aria-sort', 'descending');
    await expect.element(getByText('Word list, descending order')).toBeInTheDocument();
    await userEvent.click(getByRole('button', { name: 'Sort by Words' }));
    await expect.element(getByRole('columnheader', { name: 'Sort by Words' })).toHaveAttribute('aria-sort', 'ascending');
    await expect.element(header).toHaveAttribute('aria-sort', 'none');
    await expect.element(getByRole('columnheader', { name: 'Level' })).not.toHaveAttribute('aria-sort');
    await expectNoAxeProblems(container);
  });

  it('satırlar tek tek ve birlikte seçilir, sayısı yazar', async () => {
    const { getByRole, getByText } = await render(<App />, adult);
    const all = getByRole('checkbox', { name: 'Select all rows' });
    await userEvent.click(getByRole('checkbox', { name: 'Select Food' }), { force: true });
    await expect.element(getByText('1 row selected')).toBeVisible();
    expect((all.element() as HTMLInputElement).indeterminate).toBe(true);
    await userEvent.click(all, { force: true });
    await expect.element(getByText('2 rows selected')).toBeVisible();
    await expect.element(getByRole('checkbox', { name: 'Select Animals' })).toBeChecked();
    await userEvent.click(all, { force: true });
    await expect.element(getByText('2 rows selected')).not.toBeInTheDocument();
  });

  it('başka sayfada seçilmiş satır listede kalır', async () => {
    const onSelectedChange = vi.fn();
    const { getByRole } = await render(<Table {...base} selected={['z']} onSelectedChange={onSelectedChange} />, adult);
    await userEvent.click(getByRole('checkbox', { name: 'Select all rows' }), { force: true });
    expect(onSelectedChange).toHaveBeenLastCalledWith(['z', 'a', 'b']);
  });

  it('dar kapta kart listesidir: sütun adı değerin yanındadır, sütun listeden, yön butondan seçilir', async () => {
    await page.viewport(390, 800);
    const { getByRole, container } = await render(<App />, adult);
    await expect.element(getByRole('table')).not.toBeInTheDocument();
    await expect.element(getByRole('list', { name: 'Word lists' })).toBeVisible();
    expect(getByRole('listitem').elements()).toHaveLength(2);
    expect(getByRole('term').elements().map((term) => term.textContent)).toEqual(['Words', 'Level', 'Words', 'Level']);
    await userEvent.click(getByRole('button', { name: /Sort by/ }));
    await userEvent.click(page.getByRole('option', { name: 'Words' }));
    await userEvent.click(getByRole('button', { name: 'Words, ascending order' }));
    await expect.element(getByRole('button', { name: 'Words, descending order' })).toBeVisible();
    await userEvent.click(getByRole('checkbox', { name: 'Select Food' }), { force: true });
    await expect.poll(() => document.getAnimations().length).toBe(0);
    await expectNoAxeProblems(container);
  });

  it.each([1000, 390])('beklerken yer tutucu, boşken cümle görünür (%i px)', async (width) => {
    await page.viewport(width, 800);
    const { getByText, getByRole, update } = await render(<Table {...base} rows={[]} loading />, adult);
    await expect.element(getByText('Loading the table').or(getByRole('status', { name: 'Loading the table' })).first()).toBeInTheDocument();
    await update(<Table {...base} rows={[]} />);
    await expect.element(getByText('No rows yet.')).toBeVisible();
    await update(<Table {...base} rows={[]} empty="Add your first list." />);
    await expect.element(getByText('Add your first list.')).toBeVisible();
    // Eldeki satırlar yeni veri beklenirken durur.
    await update(<Table {...base} loading />);
    await expect.element(getByText('Animals')).toBeVisible();
  });
});
