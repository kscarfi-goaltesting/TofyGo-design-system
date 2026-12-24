import { useState } from 'react';
import { Button, Heading, JourneyMap, Stack } from '@tofygo/ui';

const stops = [
  { id: 'istanbul', name: 'Istanbul', city: 'istanbul' },
  { id: 'london', name: 'London', city: 'london' },
  { id: 'tokyo', name: 'Tokyo', city: 'tokyo' },
] as const;

export default function Example() {
  const [current, setCurrent] = useState('istanbul');
  return (
    <Stack gap="lg" align="stretch">
      <Heading level={1}>My journey</Heading>
      <JourneyMap label="My journey" stops={stops} current={current} />
      <Button onPress={() => setCurrent('london')}>Go to London</Button>
    </Stack>
  );
}
