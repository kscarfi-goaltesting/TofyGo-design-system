import { useState } from 'react';
import { FlashcardsIcon, HiddenObjectsIcon, MemoryGameIcon, SpellSprintIcon } from '@tofygo/icons';
import { GameCard, Grid, Heading, Stack } from '@tofygo/ui';

const games = [
  { id: 'flashcards', title: 'Flashcards', description: 'Turn a card.', icon: FlashcardsIcon },
  { id: 'memory', title: 'Memory Game', description: 'Find two cards.', icon: MemoryGameIcon },
  { id: 'hidden', title: 'Hidden Objects', description: 'Look for hidden things.', icon: HiddenObjectsIcon },
  { id: 'spell', title: 'Spell Sprint', description: 'Opens on Friday.', icon: SpellSprintIcon, later: true },
];

export default function Example() {
  const [played, setPlayed] = useState<readonly string[]>([]);

  return (
    <Stack gap="md">
      <Heading level={2}>Games</Heading>
      <Grid itemWidth="xs" maxColumns={4} gap="sm">
        {games.map(({ id, title, description, icon, later }, index) => (
          <GameCard
            key={id}
            title={title}
            description={description}
            icon={icon}
            color={((index % 4) + 1) as 1 | 2 | 3 | 4}
            done={played.includes(id)}
            onPress={later ? undefined : () => setPlayed([...played, id])}
          />
        ))}
      </Grid>
    </Stack>
  );
}
