import { useState } from 'react';
import { Button, FlashCard, Heading, Stack, type WordName } from '@tofygo/ui';

const cards: readonly { word: WordName; back: string }[] = [
  { word: 'umbrella', back: 'It keeps you dry in the rain.' },
  { word: 'key', back: 'You open a door with it.' },
  { word: 'hat', back: 'You wear it on your head.' },
];

export default function Example() {
  const [deck, setDeck] = useState(cards);
  const [card, ...rest] = deck;

  if (!card) return <Button onPress={() => setDeck(cards)}>Start again</Button>;
  return (
    <Stack gap="md">
      <Heading level={2}>Flashcards</Heading>
      {/* `key`: yeni kart ön yüzüyle gelir. */}
      <FlashCard key={card.word} text={card.word} word={card.word} back={card.back} />
      <Stack direction="horizontal" gap="sm" wrap>
        <Button variant="secondary" onPress={() => setDeck([...rest, card])}>
          Again
        </Button>
        <Button onPress={() => setDeck(rest)}>I know it</Button>
      </Stack>
    </Stack>
  );
}
