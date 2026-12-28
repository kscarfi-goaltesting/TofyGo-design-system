import { useState } from 'react';
import { Button, Dialog, Stack, TextField } from '@ds/ui';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Class 4B');
  const [draft, setDraft] = useState(name);
  const start = () => {
    setDraft(name);
    setOpen(true);
  };
  const save = () => {
    setName(draft.trim());
    setOpen(false);
  };
  return (
    <Stack gap="sm" align="start">
      <Button variant="secondary" onPress={start}>
        Rename class
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={`New name for ${name}`}
        description="Children see the new name."
        actions={
          <>
            <Button variant="secondary" size="md" onPress={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="md" disabled={!draft.trim()} onPress={save}>
              Save name
            </Button>
          </>
        }
      >
        <TextField label="Class name" value={draft} onChange={setDraft} />
      </Dialog>
    </Stack>
  );
}
