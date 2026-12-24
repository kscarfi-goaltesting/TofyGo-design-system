import { useState } from 'react';
import { dealMemoryCards, Grid, Heading, MemoryTile, Stack, Text, useMemoryGame, type WordName } from '@tofygo/ui';

const words: readonly WordName[] = ['key', 'bread', 'camera', 'boots'];

export default function Example() {
  // Kartlar bir kez karıştırılır; her çizimde yeniden dağıtılmaz.
  const [cards] = useState(() => dealMemoryCards(words));
  const game = useMemoryGame({ cards });

  return (
    <Stack gap="md">
      <Heading level={2}>Memory Game</Heading>
      <Grid itemWidth="xs" maxColumns={4} gap="sm">
        {cards.map((card, index) => (
          <MemoryTile
            key={card.id}
            text={card.pairId}
            word={card.id.endsWith('-a') ? (card.pairId as WordName) : undefined}
            position={`Card ${index + 1} of ${cards.length}`}
            status={game.status(card)}
            onPress={() => game.flip(card.id)}
          />
        ))}
      </Grid>
      {game.done && <Text size="label">You found all the pairs.</Text>}
    </Stack>
  );
}
