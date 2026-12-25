import { useState } from 'react';
import { TrashIcon } from '@ds/icons';
import { AlertDialog, Button } from '@ds/ui';

export function DeleteClass({ onDelete }: { onDelete: () => Promise<void> }) {
  const [asking, setAsking] = useState(false);
  return (
    <>
      <Button variant="danger" icon={TrashIcon} onPress={() => setAsking(true)}>
        Delete the class
      </Button>
      <AlertDialog
        open={asking}
        onOpenChange={setAsking}
        title="Delete class 4A?"
        description="24 children leave the class. You cannot undo this."
        confirmLabel="Delete class 4A"
        onConfirm={onDelete}
      />
    </>
  );
}
