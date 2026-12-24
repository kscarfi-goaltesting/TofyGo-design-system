import { useState } from 'react';
import { Button, Heading, Stack, Surface, TofyStage } from '@tofygo/ui';

export default function Example() {
  const [greeted, setGreeted] = useState(false);
  return (
    <Surface tone="dusk" paw="top-right" rounded>
      <Stack align="center" gap="sm">
        <TofyStage motion="hello" onEnd={() => setGreeted(true)} />
        <Heading level={2}>Hi! I’m Tofy.</Heading>
        <Button>{greeted ? 'Open it' : 'Hi, Tofy!'}</Button>
      </Stack>
    </Surface>
  );
}
