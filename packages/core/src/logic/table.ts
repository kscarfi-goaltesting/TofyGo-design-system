import { useState } from 'react';
import type { TableColumn, TableProps } from '../components/Table.ts';
import { useMessages } from '../messages/provider.tsx';
import { TableTexts } from '../messages/texts.ts';

type Options<Row> = Pick<TableProps<Row>, 'columns' | 'rows' | 'rowId' | 'sort' | 'onSortChange' | 'selected' | 'onSelectedChange' | 'loading'>;

/** Table'ın iki platformda ve iki biçimde de aynı olan işi: sıralama, seçme ve sütunların payı. */
export function useTable<Row>({ columns, rows, rowId, sort, onSortChange, selected, onSelectedChange, loading = false }: Options<Row>) {
  const messages = useMessages(TableTexts);
  const header = (id: string) => columns.find((column) => column.id === id)?.header ?? id;
  const written = sort ? messages[sort.direction](header(sort.column)) : '';
  const [seen, setSeen] = useState(written);
  const [news, setNews] = useState('');
  if (seen !== written) {
    setSeen(written);
    setNews(written);
  }
  const ids = rows.map(rowId);
  const chosen = ids.filter((id) => selected?.includes(id));
  const sortable = columns.filter((column) => column.sortable && onSortChange);
  const primary = columns.find((column) => column.primary) ?? columns[0];
  const shareOf = (column: TableColumn<Row>) => column.share ?? (column === primary ? 2 : 1);
  return {
    /** Kartın başlığı olan sütun. Verilmediyse ilki. */
    primary,
    /** Sütunun geniş kaptaki payı ve bütün payların toplamı. */
    shareOf,
    whole: columns.reduce((sum, column) => sum + shareOf(column), 0),
    /** Eldeki satırlar yeni veri beklenirken durur; yer tutucu yalnızca hiç satır yokken çizilir. */
    isWaiting: loading && rows.length === 0,
    isEmpty: !loading && rows.length === 0,
    /** Sıralama değişince söylenir. */
    news,
    isSortable: (column: TableColumn<Row>) => sortable.includes(column),
    directionOf: (column: TableColumn<Row>) => (sort?.column === column.id ? sort.direction : undefined),
    /** Başlığa basınca: aynı sütun ters döner, yeni sütun küçükten büyüğe başlar. */
    sortBy: (column: TableColumn<Row>) => onSortChange?.({ column: column.id, direction: sort?.column === column.id && sort.direction === 'ascending' ? 'descending' : 'ascending' }),
    /** Dar kapta başlık yoktur: sütun listeden, yönü yanındaki butondan seçilir. */
    sortOptions: sortable.map(({ id, header: name }) => ({ value: id, label: name })),
    /** Sıralanan tek sütun. Seçilecek bir şey yoktur: liste açılmaz, başlıktaki sıralama butonu durur. */
    onlySort: sortable.length === 1 ? sortable[0] : undefined,
    sorted: sortable.find((column) => column.id === sort?.column),
    written,
    chooseSort: (column: string) => onSortChange?.({ column, direction: sort?.direction ?? 'ascending' }),
    selects: selected !== undefined,
    count: chosen.length,
    all: chosen.length > 0 && chosen.length === ids.length,
    some: chosen.length > 0 && chosen.length < ids.length,
    isSelected: (id: string) => selected?.includes(id) ?? false,
    /** Başka sayfada seçilmiş satırlar olduğu gibi kalır. */
    toggle: (id: string, on: boolean) => onSelectedChange?.(on ? [...(selected ?? []), id] : (selected ?? []).filter((other) => other !== id)),
    toggleAll: (on: boolean) => {
      const rest = (selected ?? []).filter((id) => !ids.includes(id));
      onSelectedChange?.(on ? [...rest, ...ids] : rest);
    },
  };
}
