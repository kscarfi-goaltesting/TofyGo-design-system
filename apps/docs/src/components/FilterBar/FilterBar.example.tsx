import { useState } from 'react';
import { FilterBar, List, ListItem, Stack, Text } from '@ds/ui';

const filters = [
  {
    id: 'skill',
    label: 'Skill',
    multiple: true,
    options: [
      { value: 'reading', label: 'Reading' },
      { value: 'writing', label: 'Writing' },
    ],
  },
  {
    id: 'week',
    label: 'Week',
    options: [
      { value: 'this', label: 'This week' },
      { value: 'last', label: 'Last week' },
    ],
  },
];

interface Report {
  id: string;
  title: string;
  skill: string;
  week: string;
}

export default function Example({ reports = [] }: { reports?: Report[] }) {
  const [value, setValue] = useState<Readonly<Record<string, readonly string[]>>>({});
  const { skill = [], week = [] } = value;
  const left = reports.filter((report) => (skill.length === 0 || skill.includes(report.skill)) && (week.length === 0 || week.includes(report.week)));
  return (
    <Stack align="stretch">
      <FilterBar label="Filter reports" filters={filters} value={value} onChange={setValue} result={`${left.length} reports`} />
      {left.length > 0 ? (
        <List label="Reports" divided>
          {left.map((report) => (
            <ListItem key={report.id} title={report.title} />
          ))}
        </List>
      ) : (
        <Text tone="soft">No report has all of these. Take one filter out.</Text>
      )}
    </Stack>
  );
}
