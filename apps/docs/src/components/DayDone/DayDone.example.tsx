import { useState } from 'react';
import { Button, DayDone, Heading, Stack } from '@tofygo/ui';

export default function Example() {
  const [done, setDone] = useState(false);
  if (done) return <DayDone description="London is waiting on the map." onClose={() => setDone(false)} />;
  return (
    <Stack gap="md" align="start">
      <Heading level={1}>The last task today</Heading>
      <Button onPress={() => setDone(true)}>Finish</Button>
    </Stack>
  );
}
