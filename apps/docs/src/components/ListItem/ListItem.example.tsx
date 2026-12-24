import { useState } from 'react';
import { FlashcardsIcon, MemoryGameIcon, SpellSprintIcon } from '@tofygo/icons';
import { Card, Heading, List, ListItem, Stack } from '@tofygo/ui';

const games = [
  { id: 'memory', title: 'Memory Game', description: 'Find the pairs.', icon: MemoryGameIcon },
  { id: 'cards', title: 'Flashcards', description: 'Turn the card. Say the word.', icon: FlashcardsIcon },
  { id: 'sprint', title: 'Spell Sprint', description: 'Build the word.', icon: SpellSprintIcon },
];

export default function Example() {
  const [game, setGame] = useState('memory');

  return (
    <Card>
      <Stack gap="sm">
        <Heading level={2}>Pick a game</Heading>
        <List label="Games">
          {games.map(({ id, ...row }) => (
            <ListItem key={id} {...row} selected={id === game} onPress={() => setGame(id)} />
          ))}
        </List>
      </Stack>
    </Card>
  );
}
