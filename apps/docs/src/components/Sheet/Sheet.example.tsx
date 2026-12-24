import { useState } from 'react';
import { ListIcon } from '@tofygo/icons';
import { Button, List, ListItem, Sheet } from '@tofygo/ui';

const words = [
  { word: 'suitcase', meaning: 'You put your clothes in it.' },
  { word: 'ticket', meaning: 'You show it on the train.' },
  { word: 'map', meaning: 'It shows the streets.' },
];

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" icon={ListIcon} onPress={() => setOpen(true)}>
        New words
      </Button>
      <Sheet open={open} onOpenChange={setOpen} title="New words" size="md" actions={<Button onPress={() => setOpen(false)}>Start</Button>}>
        <List label="Words" divided>
          {words.map(({ word, meaning }) => (
            <ListItem key={word} title={word} description={meaning} />
          ))}
        </List>
      </Sheet>
    </>
  );
}
