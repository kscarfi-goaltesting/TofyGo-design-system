import { useState } from 'react';
import { Card, ListItem, RangeSlider, Stack } from '@tofygo/ui';

const classes = [
  { id: '3a', name: 'Class 3A', age: 8 },
  { id: '4b', name: 'Class 4B', age: 9 },
  { id: '6c', name: 'Class 6C', age: 11 },
];

export default function Example() {
  const [ages, setAges] = useState<[number, number]>([8, 10]);
  const [from, to] = ages;

  return (
    <Card>
      <Stack>
        <RangeSlider label="Ages" min={8} max={15} value={ages} onChange={setAges} />
        <Stack gap="none">
          {classes
            .filter(({ age }) => age >= from && age <= to)
            .map(({ id, name, age }) => (
              <ListItem key={id} title={name} description={`Age ${age}`} />
            ))}
        </Stack>
      </Stack>
    </Card>
  );
}
