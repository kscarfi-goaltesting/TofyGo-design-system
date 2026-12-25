import { useState } from 'react';
import { Button, Card, MultiSelect, Stack } from '@ds/ui';

const classes = [
  { value: '3a', label: 'Class 3A' },
  { value: '3b', label: 'Class 3B' },
  { value: '4a', label: 'Class 4A' },
  { value: '4b', label: 'Class 4B' },
  { value: 'club', label: 'Reading club' },
];

export default function Example() {
  const [picked, setPicked] = useState<string[]>([]);
  const [asked, setAsked] = useState(false);
  const missing = asked && picked.length === 0;
  return (
    <Card>
      <Stack>
        <MultiSelect
          label="Classes"
          description="Every class gets the same homework."
          options={classes}
          value={picked}
          onChange={setPicked}
          status={missing ? 'danger' : 'default'}
          message={missing ? 'Pick a class to send the homework.' : undefined}
        />
        <Button onPress={() => setAsked(true)}>Send homework</Button>
      </Stack>
    </Card>
  );
}
