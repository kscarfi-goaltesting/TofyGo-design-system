import { ListeningIcon, ReadingIcon } from '@tofygo/icons';
import { ActivityRow, Card, List } from '@tofygo/ui';

const done = [
  { id: 'a', title: 'Listening in London', time: 'Today, 17:40', result: '8 of 10 words', icon: ListeningIcon },
  { id: 'b', title: 'Reading in Istanbul', time: 'Yesterday, 18:05', result: 'Finished', icon: ReadingIcon },
];

export default function Example({ onOpen }: { onOpen?: (id: string) => void }) {
  return (
    <Card>
      <List label="Deniz this week">
        {done.map(({ id, ...activity }) => (
          <ActivityRow key={id} {...activity} onPress={() => onOpen?.(id)} />
        ))}
      </List>
    </Card>
  );
}
