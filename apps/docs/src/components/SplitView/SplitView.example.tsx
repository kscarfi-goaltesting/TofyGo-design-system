import { useState } from 'react';
import { Card, Heading, List, ListItem, SplitView, Text } from '@tofygo/ui';

const reports = [
  { id: 'deniz', name: 'Deniz', note: 'Twelve new words this week.' },
  { id: 'ada', name: 'Ada', note: 'Nine new words this week.' },
];

export default function Example() {
  const [picked, setPicked] = useState(reports[0]!);
  const [open, setOpen] = useState(false);
  return (
    <SplitView
      listLabel="Reports"
      detailLabel={picked.name}
      showDetail={open}
      onBack={() => setOpen(false)}
      list={
        <List label="Reports">
          {reports.map((report) => (
            <ListItem
              key={report.id}
              title={report.name}
              selected={report.id === picked.id}
              onPress={() => {
                setPicked(report);
                setOpen(true);
              }}
            />
          ))}
        </List>
      }
      detail={
        <Card>
          <Heading level={2}>{picked.name}</Heading>
          <Text>{picked.note}</Text>
        </Card>
      }
    />
  );
}
