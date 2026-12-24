import type { TableColumn, TableSort } from '@tofygo/core';
import { useState } from 'react';
import { Button, Stack, Table } from '@tofygo/ui';

interface WordList {
  id: string;
  name: string;
  words: number;
}
const lists: WordList[] = [
  { id: 'animals', name: 'Animals', words: 24 },
  { id: 'city', name: 'In the city', words: 32 },
  { id: 'food', name: 'Food and drinks', words: 18 },
];
const columns: TableColumn<WordList>[] = [
  { id: 'name', header: 'Word list', cell: (row) => row.name, primary: true, sortable: true },
  { id: 'words', header: 'Words', cell: (row) => row.words, align: 'end', sortable: true },
];

export default function Example() {
  const [sort, setSort] = useState<TableSort>({ column: 'name', direction: 'ascending' });
  const [selected, setSelected] = useState<string[]>([]);
  const turn = sort.direction === 'ascending' ? 1 : -1;
  const rows = lists.toSorted((a, b) => turn * (sort.column === 'words' ? a.words - b.words : a.name.localeCompare(b.name)));
  return (
    <Stack gap="md">
      <Table caption="Word lists" columns={columns} rows={rows} rowId={(row) => row.id} rowLabel={(row) => row.name} sort={sort} onSortChange={setSort} selected={selected} onSelectedChange={setSelected} />
      <Button disabled={selected.length === 0}>Give to the class</Button>
    </Stack>
  );
}
