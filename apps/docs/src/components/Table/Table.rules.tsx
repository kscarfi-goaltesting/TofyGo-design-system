import { DescriptionList, Table } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

interface Row {
  id: string;
  name: string;
  words: number;
}
const rows: Row[] = [
  { id: 'a', name: 'Animals', words: 24 },
  { id: 'b', name: 'Food', words: 118 },
];
const base = { rows, rowId: (row: Row) => row.id, rowLabel: (row: Row) => row.name };
const name = { id: 'name', header: 'Word list', cell: (row: Row) => row.name, primary: true };
const words = { id: 'words', header: 'Words', cell: (row: Row) => row.words };

export default {
  'numbers-end': {
    do: <Table {...base} caption="Word lists" columns={[name, { ...words, align: 'end' }]} />,
    dont: <Table {...base} caption="Word lists" columns={[name, words]} />,
  },
  'no-ranking': {
    do: (
      <Table
        {...base}
        caption="Topics this week"
        columns={[
          { ...name, header: 'Topic' },
          { ...words, header: 'Words heard', align: 'end' },
        ]}
      />
    ),
    dont: (
      <Table
        rows={[
          { id: 'a', name: 'Student A', words: 1 },
          { id: 'b', name: 'Student B', words: 2 },
        ]}
        rowId={(row) => row.id}
        rowLabel={(row) => row.name}
        caption="Class ranking"
        columns={[
          // Sıra başta durur: dar ekranda da ilk görünen odur.
          { ...words, header: 'Place' },
          { ...name, header: 'Student' },
        ]}
      />
    ),
  },
  'more-than-one': {
    do: (
      <DescriptionList
        items={[
          { id: 'list', term: 'Word list', description: 'Animals' },
          { id: 'words', term: 'Words', description: '24' },
        ]}
      />
    ),
    dont: <Table {...base} rows={rows.slice(0, 1)} caption="Word list" columns={[name, { ...words, align: 'end' }]} />,
  },
} satisfies RuleExamples;
