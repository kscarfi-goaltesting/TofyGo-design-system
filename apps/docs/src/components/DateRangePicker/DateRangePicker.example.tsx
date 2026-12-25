import { useState } from 'react';
import { Button, Card, DateRangePicker, Stack, type DayRange } from '@ds/ui';

const presets = [
  { label: 'This week', value: { start: '2026-12-21', end: '2026-12-27' } },
  { label: 'Last week', value: { start: '2026-12-14', end: '2026-12-20' } },
  { label: 'First term', value: { start: '2026-09-14', end: '2027-01-15' } },
];

export default function Example() {
  const [days, setDays] = useState<DayRange | null>(null);
  const [asked, setAsked] = useState(false);
  const missing = asked && !days;
  return (
    <Card>
      <Stack>
        <DateRangePicker
          label="Report days"
          description="The report covers what the class did on these days."
          value={days}
          onChange={setDays}
          presets={presets}
          max="2027-01-15"
          status={missing ? 'danger' : 'default'}
          message={missing ? 'Pick the days to send the report.' : undefined}
        />
        <Button onPress={() => setAsked(true)}>Send report</Button>
      </Stack>
    </Card>
  );
}
