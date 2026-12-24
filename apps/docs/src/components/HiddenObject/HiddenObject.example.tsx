import { useState } from 'react';
import { Button, Heading, HiddenObject, Stack } from '@tofygo/ui';

// Yer ve boy sahnenin sol üst köşesinden, 0 ile 1 arası.
const objects = [
  { id: 'teapot', text: 'teapot', x: 0.045, y: 0.68, width: 0.065, height: 0.14 },
  { id: 'sun', text: 'sun', x: 0.585, y: 0.075, width: 0.112, height: 0.185 },
  { id: 'boat', text: 'boat', x: 0.31, y: 0.32, width: 0.47, height: 0.38 },
];

export default function Example() {
  const [done, setDone] = useState(false);

  return (
    <Stack gap="md">
      <Heading level={2}>Hidden Objects</Heading>
      <HiddenObject label="Find the objects" scene="istanbul" alt="A ferry by the sea." objects={objects} onDone={() => setDone(true)} />
      {done && <Button onPress={() => {}}>Continue</Button>}
    </Stack>
  );
}
