import { Grid, Heading, MemoryTile, Stack, Text, useMemoryGame, type WordName } from '@tofygo/ui';

/** Kartların sırası oyunun verisiyle gelir. Çizerken karıştırılsa sunucu ile tarayıcı ayrı taşlar dizerdi. */
const cards = ['boots-a', 'key-b', 'bread-a', 'camera-b', 'key-a', 'boots-b', 'camera-a', 'bread-b'].map((id) => ({ id, pairId: id.slice(0, -2) }));

export default function Example() {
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
