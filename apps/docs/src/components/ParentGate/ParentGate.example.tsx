import { useState } from 'react';
import { SettingsIcon } from '@tofygo/icons';
import { Button, Heading, ParentGate, Stack } from '@tofygo/ui';

export default function Example() {
  const [asking, setAsking] = useState(false);
  const [settings, setSettings] = useState(false);
  return (
    <Stack gap="md" align="start">
      <Button variant="secondary" icon={SettingsIcon} onPress={() => setAsking(true)}>
        Settings
      </Button>
      {settings && <Heading level={2}>Settings</Heading>}
      <ParentGate open={asking} onOpenChange={setAsking} onPass={() => setSettings(true)} description="Settings are for grown-ups." />
    </Stack>
  );
}
