import { useState } from 'react';
import { Button, Heading, MatchPair, Stack, type WordName } from '@tofygo/ui';

const words: readonly WordName[] = ['key', 'bread', 'camera', 'boots'];
const pictures = words.map((word) => ({ id: `${word}-picture`, pairId: word, text: word, word }));
// Kelimeler çizimlerden farklı sırada verilir.
const names = ['camera', 'key', 'boots', 'bread'].map((word) => ({ id: `${word}-name`, pairId: word, text: word }));

export default function Example() {
  const [done, setDone] = useState(false);

  return (
    <Stack gap="md">
      <Heading level={2}>Match the Words</Heading>
      <MatchPair label="Match the words" left={pictures} right={names} onDone={() => setDone(true)} />
      {done && <Button onPress={() => {}}>Continue</Button>}
    </Stack>
  );
}
