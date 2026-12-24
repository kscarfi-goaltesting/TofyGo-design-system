import { useState } from 'react';
import { Button, Grid, Heading, Stack, WordCard, type WordName } from '@tofygo/ui';

const words: readonly WordName[] = ['key', 'bread', 'camera', 'boots'];

export default function Example() {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <Stack gap="md">
      <Heading level={2}>Pack for the trip</Heading>
      <Grid itemWidth="xs" maxColumns={2} gap="sm">
        {words.map((word) => (
          <WordCard key={word} text={word} word={word} status={picked === word ? 'selected' : 'idle'} onPress={() => setPicked(word)} />
        ))}
      </Grid>
      <Button disabled={picked === null}>Continue</Button>
    </Stack>
  );
}
