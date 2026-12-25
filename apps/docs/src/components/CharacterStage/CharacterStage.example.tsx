import { useState } from 'react';
import { Button, Heading, Stack, Surface, CharacterStage } from '@ds/ui';

export default function Example() {
  const [greeted, setGreeted] = useState(false);
  return (
    <Surface tone="welcome" emblem="top-right" rounded>
      <Stack align="center" gap="sm">
        <CharacterStage motion="hello" onEnd={() => setGreeted(true)} />
        <Heading level={2}>Hi! I’m Tofy.</Heading>
        <Button>{greeted ? 'Open it' : 'Hi, Tofy!'}</Button>
      </Stack>
    </Surface>
  );
}
