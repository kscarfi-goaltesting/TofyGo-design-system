import { useState } from 'react';
import { Button, CheckboxGroup, Stack } from '@tofygo/ui';

const days = [
  { value: 'mon', label: 'Monday' },
  { value: 'wed', label: 'Wednesday' },
  { value: 'fri', label: 'Friday' },
];

export default function Example({ onSave }: { onSave?: (days: string[]) => void }) {
  const [picked, setPicked] = useState<string[]>([]);
  const [asked, setAsked] = useState(false);
  const missing = asked && picked.length === 0;
  return (
    <Stack gap="md" align="stretch">
      <CheckboxGroup
        label="Which days do you want to play?"
        options={days}
        value={picked}
        onChange={setPicked}
        status={missing ? 'not-yet' : 'default'}
        message={missing ? 'Pick at least one day.' : undefined}
      />
      <Button onPress={() => (picked.length ? onSave?.(picked) : setAsked(true))}>Save my days</Button>
    </Stack>
  );
}
