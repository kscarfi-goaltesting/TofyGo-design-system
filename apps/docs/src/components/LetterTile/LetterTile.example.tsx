import { useState } from 'react';
import { LetterTile, Stack, Text } from '@tofygo/ui';

const letters = ['h', 'a', 't'];

export default function Example() {
  const [picked, setPicked] = useState<readonly number[]>([]);

  return (
    <Stack gap="md">
      <Text size="question">{picked.map((index) => letters[index]).join('') || 'Touch a letter.'}</Text>
      <Stack direction="horizontal" gap="xs">
        {letters.map((letter, index) => (
          <LetterTile key={letter} letter={letter} status={picked.includes(index) ? 'placed' : 'idle'} onPress={() => setPicked([...picked, index])} />
        ))}
      </Stack>
    </Stack>
  );
}
