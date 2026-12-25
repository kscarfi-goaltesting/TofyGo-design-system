import { tableSizes, type TableColumn, type TableProps, type TableSort } from '@ds/core';
import { Badge, Button, EmptyState, Stack, Table } from '@ds/ui';
import { useState } from 'react';
import type { Meta, StoryObj } from '../../story.ts';

/** Örnek veri: kelime listeleri. */
interface WordList {
  id: string;
  name: string;
  level: 'Easy' | 'Medium' | 'Hard';
  words: number;
  ready: boolean;
}
const lists: WordList[] = [
  { id: 'animals', name: 'Animals', level: 'Easy', words: 24, ready: true },
  { id: 'city', name: 'In the city', level: 'Medium', words: 32, ready: true },
  { id: 'food', name: 'Food and drinks', level: 'Easy', words: 18, ready: false },
  { id: 'travel', name: 'At the airport', level: 'Hard', words: 40, ready: true },
];
const columns: TableColumn<WordList>[] = [
  { id: 'name', header: 'Word list', cell: (row) => row.name, primary: true, sortable: true },
  { id: 'level', header: 'Level', cell: (row) => row.level },
  { id: 'ready', header: 'Status', cell: (row) => <Badge tone={row.ready ? 'correct' : 'neutral'}>{row.ready ? 'Ready' : 'Draft'}</Badge> },
  { id: 'words', header: 'Words', cell: (row) => row.words, align: 'end', sortable: true },
];
const base = { caption: 'Word lists', columns, rowId: (row: WordList) => row.id, rowLabel: (row: WordList) => row.name };

const Working = ({ pick, rows: given = lists, ...props }: Partial<TableProps<WordList>> & { pick?: string[] }) => {
  const [sort, setSort] = useState<TableSort>({ column: 'name', direction: 'ascending' });
  const [selected, setSelected] = useState(pick ?? []);
  const rows = [...given].sort((a, b) => (sort.column === 'words' ? a.words - b.words : a.name.localeCompare(b.name)) * (sort.direction === 'ascending' ? 1 : -1));
  return <Table {...base} rows={rows} sort={sort} onSortChange={setSort} {...(pick && { selected, onSelectedChange: setSelected })} {...props} />;
};

const meta = {
  id: 'table',
  title: 'Bileşenler/Veri ve içerik/Table',
  component: Table<WordList>,
  args: { ...base, rows: lists },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof Table<WordList>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: (args) => <Working {...args} /> };
/** Seçme kutuları ve seçilen satır sayısı. */
export const Selecting: Story = { render: () => <Working pick={['animals', 'city']} /> };
/** Satır gelene kadar yer tutucu durur. */
export const Loading: Story = { args: { rows: [], loading: true } };
/** Satır yokken ne yapılacağı yazar. */
export const Empty: Story = {
  args: { rows: [], empty: <EmptyState title="No word lists yet." description="Add a list, then pick the class." action={<Button>Add a list</Button>} /> },
};

/** Üç boy, bekleme ve boş hâl. */
export const Overview: Story = {
  render: () => (
    <Stack gap="xl">
      {tableSizes.map((size) => (
        <Working key={size} caption={`Size ${size}`} size={size} pick={size === 'md' ? ['city'] : undefined} />
      ))}
      <Table {...base} caption="Loading" rows={[]} loading />
      <Table {...base} caption="Empty" rows={[]} />
    </Stack>
  ),
};
