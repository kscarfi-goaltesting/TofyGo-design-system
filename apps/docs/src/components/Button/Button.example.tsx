import { useState } from 'react';
import { ArrowRightIcon, ListenIcon } from '@tofygo/icons';
import { Button, Stack, Text } from '@tofygo/ui';

export default function Example() {
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    await new Promise<void>((resolve) => setTimeout(resolve, 2000));
    setSaving(false);
  }

  return (
    <Stack gap="sm">
      <Text>Listen first, then go on.</Text>
      <Button variant="secondary" icon={ListenIcon} fullWidth>
        Listen again
      </Button>
      <Button icon={ArrowRightIcon} iconPosition="end" loading={saving} loadingLabel="Saving…" onPress={save} fullWidth>
        Continue
      </Button>
    </Stack>
  );
}
