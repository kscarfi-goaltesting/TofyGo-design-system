import { useState } from 'react';
import { formatDay } from '@tofygo/core';
import { Calendar, Card, Heading, Stack, Text } from '@tofygo/ui';

export default function Example() {
  const [day, setDay] = useState('2026-12-17');
  return (
    <Card>
      <Stack>
        <Heading level={2} size="card">
          Next report
        </Heading>
        <Calendar label="Report day" value={day} onChange={setDay} min="2026-12-07" max="2027-03-31" />
        <Text>The report comes on {formatDay(day, 'en')}.</Text>
      </Stack>
    </Card>
  );
}
