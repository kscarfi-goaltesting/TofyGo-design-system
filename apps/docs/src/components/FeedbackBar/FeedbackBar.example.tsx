import { useState } from 'react';
import { Button, FeedbackBar, Stack } from '@tofygo/ui';

export default function Example() {
  const [answered, setAnswered] = useState(false);
  return (
    <Stack gap="none">
      <Stack padding="md">
        <Button variant="secondary" onPress={() => setAnswered(true)}>
          Answer the question
        </Button>
      </Stack>
      <FeedbackBar kind={answered ? 'correct' : null} message="A cat says “meow”." onAction={() => setAnswered(false)} />
    </Stack>
  );
}
