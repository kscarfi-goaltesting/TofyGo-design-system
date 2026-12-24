import { useState } from 'react';
import { Button, Card, DatePicker, Stack } from '@tofygo/ui';

export default function Example() {
  const [day, setDay] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const change = (next: string | null) => {
    setDay(next);
    setSaved(false);
  };
  return (
    <Card>
      <Stack gap="md">
        <DatePicker
          label="Report day"
          description="We send the first report on this day."
          min="2026-12-24"
          max="2027-06-30"
          value={day}
          onChange={change}
          status={saved ? 'correct' : 'default'}
          message={saved ? 'The report day is saved.' : undefined}
        />
        <Button disabled={day === null} onPress={() => setSaved(true)}>
          Save
        </Button>
      </Stack>
    </Card>
  );
}
