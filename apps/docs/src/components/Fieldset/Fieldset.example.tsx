import { useState } from 'react';
import { Button, Fieldset, Stack, Switch, TextField } from '@tofygo/ui';

export default function Example({ onSave }: { onSave?: () => Promise<void> }) {
  const [saving, setSaving] = useState(false);
  const save = async () => {
    setSaving(true);
    await onSave?.();
    setSaving(false);
  };
  return (
    <Stack gap="md" align="stretch">
      <Fieldset legend="Your child" description="Only you can see this." disabled={saving}>
        <TextField label="First name" />
        <TextField label="School" optional />
        <Switch label="Weekly report" defaultChecked />
      </Fieldset>
      <Button loading={saving} loadingLabel="Saving" onPress={() => void save()}>
        Save
      </Button>
    </Stack>
  );
}
