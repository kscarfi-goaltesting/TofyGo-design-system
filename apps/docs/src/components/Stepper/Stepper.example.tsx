import { useState } from 'react';
import { Button, Card, Stack, Stepper, TextField } from '@tofygo/ui';

const steps = [
  { id: 'class', label: 'Name your class', description: 'Example: Class 4B' },
  { id: 'children', label: 'Add the children', description: 'Two letters are enough' },
  { id: 'letter', label: 'Print the letter', description: 'One page for each home' },
];

export default function Example() {
  const [at, setAt] = useState(0);
  const done = at === steps.length;

  return (
    <Card>
      <Stack gap="md">
        <Stepper label="Set up your class" steps={steps} current={steps[Math.min(at, 2)]!.id} done={done} />
        {at === 0 && <TextField label="Class name" />}
        <Button onPress={() => setAt(done ? 0 : at + 1)}>{done ? 'Start again' : 'Next'}</Button>
      </Stack>
    </Card>
  );
}
