import { useState } from 'react';
import { Card, Stack, Switch, TimePicker } from '@tofygo/ui';

export default function Example() {
  const [isOn, setOn] = useState(true);
  const [time, setTime] = useState<string | null>('18:30');
  return (
    <Card>
      <Stack gap="md">
        <Switch label="Daily reminder" description="We send one reminder a day." checked={isOn} onChange={setOn} />
        <TimePicker label="Reminder time" min="08:00" max="21:00" value={time} onChange={setTime} disabled={!isOn} />
      </Stack>
    </Card>
  );
}
