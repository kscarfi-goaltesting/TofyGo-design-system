import { useState } from 'react';
import { TrashIcon } from '@ds/icons';
import { AlertDialog, Button, Stack, Text } from '@ds/ui';

/** Yerine kendi isteğini koy. Reddedilirse pencere açık kalır ve ne olduğunu yazar. */
const deleteClass = () => new Promise<void>((done) => setTimeout(done, 800));

export default function Example() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);
  if (deleted) return <Text>Class 4B is deleted.</Text>;
  return (
    <Stack gap="sm" align="start">
      <Button variant="secondary" icon={TrashIcon} onPress={() => setOpen(true)}>
        Delete class
      </Button>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete Class 4B?"
        description="Its reports are deleted too. This cannot be undone."
        confirmLabel="Delete class"
        cancelLabel="Keep class"
        onConfirm={async () => {
          await deleteClass();
          setDeleted(true);
        }}
      />
    </Stack>
  );
}
