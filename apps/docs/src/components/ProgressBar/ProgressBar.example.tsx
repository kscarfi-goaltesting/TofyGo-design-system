import { useState } from 'react';
import { Button, Card, ProgressBar, Stack } from '@tofygo/ui';

export default function Example() {
  const [learned, setLearned] = useState(6);
  return (
    <Card>
      <Stack gap="md" align="stretch">
        <ProgressBar label="Words this week" value={learned} max={10} />
        <Button disabled={learned === 10} onPress={() => setLearned(learned + 1)}>
          Learn a word
        </Button>
      </Stack>
    </Card>
  );
}
