import { useState } from 'react';
import { Button, Card, Stack, today, VisitedDays, type DayString } from '@tofygo/ui';

export default function Example() {
  const day = today();
  const [days, setDays] = useState<DayString[]>([]);
  return (
    <Card>
      <Stack gap="lg" align="stretch">
        <VisitedDays days={days} today={day} size="lg" />
        <Button onPress={() => setDays([...days, day])}>Finish a task</Button>
      </Stack>
    </Card>
  );
}
