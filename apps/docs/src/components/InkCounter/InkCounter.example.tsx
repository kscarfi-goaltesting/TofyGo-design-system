import { useState } from 'react';
import { Button, Heading, InkCounter, Stack } from '@tofygo/ui';

export default function Example() {
  const [drops, setDrops] = useState(24);
  return (
    <Stack gap="lg">
      <Stack direction="horizontal" justify="between" align="center">
        <Heading level={1} size="title">
          London
        </Heading>
        <InkCounter value={drops} />
      </Stack>
      <Button onPress={() => setDrops(drops + 3)}>Finish the task</Button>
    </Stack>
  );
}
