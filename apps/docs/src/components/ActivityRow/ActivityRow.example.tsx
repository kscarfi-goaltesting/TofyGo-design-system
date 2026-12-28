import { ListeningIcon, ReadingIcon } from '@ds/icons';
import { ActivityRow, Card, List, Timestamp } from '@ds/ui';

const done = [
  { id: 'a', title: 'Listening in London', at: '2026-12-22T14:40:00Z', result: '8 of 10 words', icon: ListeningIcon },
  { id: 'b', title: 'Reading in Istanbul', at: '2026-12-21T15:05:00Z', result: 'Finished', icon: ReadingIcon },
];

export default function Example({ onOpen }: { onOpen?: (id: string) => void }) {
  return (
    <Card>
      <List label="Deniz this week">
        {done.map(({ id, at, ...activity }) => (
          <ActivityRow key={id} {...activity} time={<Timestamp value={at} />} onPress={() => onOpen?.(id)} />
        ))}
      </List>
    </Card>
  );
}
