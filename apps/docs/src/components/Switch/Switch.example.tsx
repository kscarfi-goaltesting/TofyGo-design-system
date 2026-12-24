import { useState } from 'react';
import { Card, Divider, Stack, Switch } from '@tofygo/ui';

export default function Example() {
  const [sound, setSound] = useState(true);
  const [music, setMusic] = useState(false);
  return (
    <Card>
      <Stack gap="xs" align="stretch">
        <Switch label="Sound" description="Tofy talks out loud." checked={sound} onChange={setSound} />
        <Divider />
        <Switch label="Music" checked={music} onChange={setMusic} />
      </Stack>
    </Card>
  );
}
