import { useState } from 'react';
import { Button, Form, Select, TextField, type FormProps } from '@ds/ui';

const levels = [
  { value: 'starters', label: 'Starters' },
  { value: 'movers', label: 'Movers' },
  { value: 'flyers', label: 'Flyers' },
];

/** Örneklerin ortak formu: öğretmen yeni bir sınıf açar. */
export function ClassForm({ name: startName = '', level: startLevel = '', onSubmit = () => {}, ...form }: Partial<FormProps> & { name?: string; level?: string }) {
  const [name, setName] = useState(startName);
  const [level, setLevel] = useState(startLevel);
  return (
    <Form
      label="New class"
      validate={() => ({ name: name.trim() ? undefined : 'Write a name.', level: level ? undefined : 'Pick a level.' })}
      onSubmit={onSubmit}
      actions={<Button submit>Save the class</Button>}
      {...form}
    >
      <TextField label="Class name" name="name" value={name} onChange={setName} />
      <Select label="Level" name="level" options={levels} value={level} onChange={setLevel} />
    </Form>
  );
}
