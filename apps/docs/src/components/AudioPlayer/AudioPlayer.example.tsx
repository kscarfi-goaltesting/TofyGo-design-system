import { useState } from 'react';
import { AudioPlayer, Button, Stack } from '@tofygo/ui';

const words = 'Deniz has a small blue boat. Every morning she sails to the island.';

export default function Example({ onNext }: { onNext?: () => void }) {
  const [heard, setHeard] = useState(false);
  return (
    <Stack gap="md" align="stretch">
      <AudioPlayer title="The little seal" source="/stories/the-little-seal.mp3" transcript={words} onEnd={() => setHeard(true)} />
      <Button onPress={onNext} variant={heard ? 'primary' : 'secondary'}>
        {heard ? 'Continue' : 'Skip the story'}
      </Button>
    </Stack>
  );
}
