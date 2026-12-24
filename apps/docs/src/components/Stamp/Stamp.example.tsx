import { useState } from 'react';
import { Button, Heading, Stack, Stamp } from '@tofygo/ui';

export default function Example() {
  const [earned, setEarned] = useState(false);
  return (
    <Stack gap="lg" align="center">
      <Stamp city="london" size="xl" state={earned ? 'stamped' : 'empty'} animated={earned} />
      <Heading level={2} align="center">
        {earned ? 'London is in your passport.' : 'London is almost yours.'}
      </Heading>
      {!earned && <Button onPress={() => setEarned(true)}>Press the stamp</Button>}
    </Stack>
  );
}
