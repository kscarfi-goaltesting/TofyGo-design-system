import { useState } from 'react';
import { Card, Slider, Stack, Text } from '@tofygo/ui';

export default function Example() {
  const [minutes, setMinutes] = useState(10);

  return (
    <Card>
      <Stack>
        <Slider label="Daily goal" min={5} max={30} step={5} value={minutes} onChange={setMinutes} formatValue={(value) => `${value} minutes`} />
        <Text tone="soft">{minutes > 20 ? 'Take a break in the middle.' : 'Short days count too.'}</Text>
      </Stack>
    </Card>
  );
}
