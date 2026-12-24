import { useState } from 'react';
import { Button, Stack, TextField } from '@tofygo/ui';

export default function Example() {
  const [name, setName] = useState('');
  const [asked, setAsked] = useState(false);
  const missing = asked && name.trim() === '';

  return (
    <Stack gap="sm">
      <TextField
        label="Class name"
        description="Your students see this name."
        value={name}
        onChange={setName}
        onSubmit={() => setAsked(true)}
        status={missing ? 'not-yet' : undefined}
        message={missing ? 'Write a name first, like Class 4B.' : undefined}
      />
      <Button onPress={() => setAsked(true)}>Save</Button>
    </Stack>
  );
}
