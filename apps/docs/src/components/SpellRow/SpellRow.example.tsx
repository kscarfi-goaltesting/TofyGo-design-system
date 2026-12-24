import { useState } from 'react';
import { Button, dealLetters, Heading, SpellRow, Stack } from '@tofygo/ui';

const words = ['key', 'bread', 'camera'];

export default function Example() {
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(false);
  const word = words[round % words.length]!;
  // Harfler her kelimede bir kez karıştırılır.
  const [letters, setLetters] = useState(() => dealLetters(word));

  const next = () => {
    setLetters(dealLetters(words[(round + 1) % words.length]!));
    setRound(round + 1);
    setDone(false);
  };

  return (
    <Stack gap="lg">
      <Heading level={2}>Spell Sprint</Heading>
      <SpellRow key={round} word={word} letters={letters} showTime onCorrect={() => setDone(true)} />
      {done && <Button onPress={next}>Next word</Button>}
    </Stack>
  );
}
