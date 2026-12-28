import { useState } from 'react';
import { Button, FoldCard, Form, TextField } from '@ds/ui';

export default function Example() {
  const [name, setName] = useState('Class 4B');
  const [open, setOpen] = useState(true);
  return (
    <FoldCard label="Class" summary={[name, 'First words']} open={open} onOpenChange={setOpen}>
      <Form label="Class" savedMessage="" onSubmit={() => setOpen(false)} actions={<Button submit>Save the class</Button>}>
        <TextField label="Class name" name="name" value={name} onChange={setName} />
      </Form>
    </FoldCard>
  );
}
