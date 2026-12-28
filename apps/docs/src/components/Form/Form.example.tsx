import { useState } from 'react';
import { Button, Form, Select, TextField } from '@ds/ui';

const levels = [
  { value: 'starters', label: 'Starters' },
  { value: 'movers', label: 'Movers' },
];

interface NewClass {
  name: string;
  level: string;
}

export default function Example({ onSave }: { onSave?: (value: NewClass) => Promise<void> }) {
  const [name, setName] = useState('');
  const [level, setLevel] = useState('');
  return (
    <Form
      label="New class"
      validate={() => ({ name: name.trim() ? undefined : 'Write a name.', level: level ? undefined : 'Pick a level.' })}
      onSubmit={() => onSave?.({ name, level })}
      actions={<Button submit>Save the class</Button>}
    >
      <TextField label="Class name" name="name" value={name} onChange={setName} />
      <Select label="Level" name="level" options={levels} value={level} onChange={setLevel} />
    </Form>
  );
}
