import { useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { tableSizes, type TableColumn, type TableSort } from '@ds/core';
import { expectNoAxeProblems, render, touchGap, touchSize } from '../../test/render.tsx';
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

/** Süren hareketleri bu paya getirip durdurur. */
const stopAt = (share: number) => {
  for (const animation of document.getAnimations()) {
    animation.pause();
    animation.currentTime = share * Number(animation.effect!.getComputedTiming().duration);
  }
};

const App = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const [sort, setSort] = useState<TableSort | null>({ column: 'name', direction: 'ascending' });
  return <Table {...base} selected={selected} onSelectedChange={setSelected} sort={sort} onSortChange={setSort} />;
};

describe('Table', () => {
  beforeEach(() => page.viewport(1000, 800));
  afterEach(async () => {
    document.documentElement.style.fontSize = '';
    await page.viewport(390, 800);
  });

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
    const wanted = parseFloat(getComputedStyle(container.querySelector('.ds-table')!).getPropertyValue(`--ds-table-row-${size}`));
    expect(wanted).toBe({ xs: 40, sm: 48, md: 56 }[size]);
    expect([...container.querySelectorAll('tr')].map((row) => row.getBoundingClientRect().height)).toEqual([wanted, wanted, wanted]);
  });

  it('satırlar gelince başlıklar yerinden oynamaz: sütunun eni payından gelir', async () => {
    const places = () => [...document.querySelectorAll('thead th')].map((cell) => Math.round(cell.getBoundingClientRect().left));
    const { update } = await render(<Table {...base} rows={[]} loading />, adult);
    const waiting = places();
    await update(<Table {...base} />);
    await expect.poll(() => document.querySelectorAll('tbody [role="row"], tbody tr').length).toBe(lists.length);
    expect(places()).toEqual(waiting);
    const wide = (share: number) => Math.round((share * document.querySelector('table')!.clientWidth) / 4);
    expect([waiting[1]! - waiting[0]!, waiting[2]! - waiting[1]!].map((width, index) => Math.abs(width - wide([2, 1][index]!)) <= 1)).toEqual([true, true]);
    await update(<Table {...base} columns={columns.map((column) => ({ ...column, share: 1 }))} />);
    expect(Math.abs(places()[1]! - places()[0]! - (places()[2]! - places()[1]!))).toBeLessThanOrEqual(1);
  });

  it.each([1000, 390])('seçme kutusunun basılı tonu yandaki ada binmez (%i px)', async (width) => {
    await page.viewport(width, 800);
    await render(<App />, adult);
    const boxes = [...document.querySelectorAll('.ds-table__select .ds-choice')];
    expect(boxes.length).toBeGreaterThan(2);
    for (const box of boxes) {
      const name = document.createRange();
      const beside = box.closest('.ds-table__select')!.nextElementSibling;
      if (!beside) continue;
      name.selectNodeContents(beside);
      expect(name.getBoundingClientRect().left).toBeGreaterThanOrEqual(box.getBoundingClientRect().right);
    }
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

  // 342, 312 ve 272: 390, 360 ve 320 px ekranda 24 px kenar payından kalan yer.
  it.each([
    [342, '100%', 1],
    [312, '100%', 1],
    [272, '100%', 1],
    [342, '200%', 2],
    [272, '200%', 2],
  ])('kartların üstünde hepsini seçme ile sıralama tek satırdadır, büyük yazıda sıralama alta iner (%i px, yazı %s)', async (width, text, lines) => {
    await page.viewport(390, 800);
    document.documentElement.style.fontSize = text;
    const { getByRole, container } = await render(
      <div style={{ width }}>
        <App />
      </div>,
      adult,
    );
    const all = getByRole('checkbox', { name: 'Select all rows' }).element();
    const tools = [all, getByRole('button', { name: /^Sort by/ }).element(), getByRole('button', { name: 'Word list, ascending order' }).element()];
    const middles = tools.map((tool) => tool.getBoundingClientRect()).map(({ top, height }) => Math.round(top + height / 2));
    expect(new Set(middles).size).toBe(lines);
    for (const tool of tools) expect(Math.min(...Object.values(touchSize(tool)))).toBeGreaterThanOrEqual(48);
    expect(touchGap(tools)).toBeGreaterThanOrEqual(8);
    // Kutu, kartların kutusuyla aynı sütundadır.
    expect(all.getBoundingClientRect().left).toBe(getByRole('checkbox', { name: 'Select Food' }).element().getBoundingClientRect().left);
    const table = container.querySelector('.ds-table')!;
    expect(table.scrollWidth).toBeLessThanOrEqual(width);
    expect(tools[2]!.getBoundingClientRect().right).toBeLessThanOrEqual(table.getBoundingClientRect().right + 0.5);
  });

  it('sıralama yoksa hepsini seçme yazısıyla durur', async () => {
    await page.viewport(390, 800);
    const plain = columns.map((column) => ({ ...column, sortable: false }));
    const { getByText } = await render(<Table {...base} columns={plain} selected={[]} onSelectedChange={() => {}} />, adult);
    expect(getByText('Select all rows').element().getBoundingClientRect().width).toBeGreaterThan(48);
  });

  it.each([false, true])('dar kapta beklerken kartların ve üstteki satırın yeri ayrılır: satırlar gelince hiçbir şey kaymaz (seçme: %s)', async (selects) => {
    await page.viewport(390, 800);
    const props = { ...base, sort: { column: 'name', direction: 'ascending' } as const, onSortChange: () => {}, ...(selects && { selected: [], onSelectedChange: () => {} }) };
    const { container, getByRole, update } = await render(<Table {...props} rows={[]} loading />, adult);
    const cards = () => [...container.querySelectorAll('.ds-table__card')].map((card) => card.getBoundingClientRect()).map(({ top, height }) => ({ top, height }));
    const waiting = cards();
    expect(waiting).toHaveLength(4);
    await expect.element(getByRole('button', { name: 'Word list, ascending order' })).toBeVisible();
    if (selects) await expect.element(getByRole('checkbox', { name: 'Select all rows' })).toBeDisabled();
    await expectNoAxeProblems(container);
    await update(<Table {...props} rows={[0, 1, 2, 3].map((row) => ({ id: `${row}`, name: 'Animals', words: row }))} />);
    await expect.poll(() => document.getAnimations().length).toBe(0);
    expect(cards()).toEqual(waiting);
  });

  it('kartlar gelince yer tutucu olduğu yerde solar: küçülmez, çizgisi kaymaz', async () => {
    await page.viewport(390, 800);
    const { container, update } = await render(<Table {...base} rows={[]} loading />, adult);
    const lines = () => [...container.querySelectorAll('.ds-skeleton')].map((line) => line.getBoundingClientRect()).flatMap(({ top, width }) => [top, width]);
    const waiting = lines();
    await update(<Table {...base} />);
    expect(container.querySelector('[inert]')).not.toBeNull();
    for (const share of [0, 0.9]) {
      stopAt(share);
      // Görüntünün yeri tam piksele yuvarlanır.
      expect(Math.max(...lines().map((at, index) => Math.abs(at - waiting[index]!)))).toBeLessThanOrEqual(1);
    }
  });

  it('odaklanan satır öne gelir: halkasını alttaki satır örtmez', async () => {
    const { container } = await render(<App />, adult);
    const [head, first, second] = container.querySelectorAll('tr');
    const over = (row: Element) => getComputedStyle(row).zIndex;
    await userEvent.tab();
    expect(head!.contains(document.activeElement)).toBe(true);
    expect([head!, first!, second!].map(over)).toEqual(['10', 'auto', 'auto']);
    while (!first!.contains(document.activeElement)) await userEvent.tab();
    expect([head!, first!, second!].map(over)).toEqual(['auto', '10', 'auto']);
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

  it('dar kapta sıralanan tek sütun varsa liste açılmaz: başlıktaki buton durur, basınca yön döner', async () => {
    await page.viewport(390, 800);
    const One = () => {
      const [sort, setSort] = useState<TableSort>({ column: 'name', direction: 'ascending' });
      return <Table {...base} columns={columns.map((column) => ({ ...column, sortable: column.id === 'name' }))} selected={[]} onSelectedChange={() => {}} sort={sort} onSortChange={setSort} />;
    };
    const { container, getByRole, getByText } = await render(<One />, adult);
    const button = getByRole('button', { name: 'Sort by Word list' });
    await expect.element(button).toBeVisible();
    expect(container.querySelector('.ds-select')).toBeNull();
    expect(touchSize(button.element()).height).toBeGreaterThanOrEqual(48);
    await userEvent.click(button);
    await expect.element(getByText('Word list, descending order')).toBeInTheDocument();
    await expectNoAxeProblems(container);
  });
});
