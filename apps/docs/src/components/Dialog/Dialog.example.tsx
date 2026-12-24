import { useState } from 'react';
import { TrashIcon } from '@tofygo/icons';
import { Button, Dialog, Stack, Text } from '@tofygo/ui';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);
  if (deleted) return <Text>Class 4B is deleted.</Text>;
  return (
    <Stack gap="sm" align="start">
      <Button variant="secondary" icon={TrashIcon} onPress={() => setOpen(true)}>
        Delete class
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        size="sm"
        title="Delete Class 4B?"
        description="Its reports are deleted too. This cannot be undone."
        actions={
          <>
            <Button variant="secondary" size="md" onPress={() => setOpen(false)}>
              Keep class
            </Button>
            <Button variant="critical" size="md" icon={TrashIcon} onPress={() => setDeleted(true)}>
              Delete class
            </Button>
          </>
        }
      />
    </Stack>
  );
}
