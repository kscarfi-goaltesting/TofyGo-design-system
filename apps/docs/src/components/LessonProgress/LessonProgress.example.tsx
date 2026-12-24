import { useState } from 'react';
import { Button, LessonProgress, Stack } from '@tofygo/ui';

export default function Example() {
  const [done, setDone] = useState(3);
  return (
    <Stack gap="md">
      <LessonProgress value={done} total={8} />
      <Button onPress={() => setDone(Math.min(done + 1, 8))}>Next</Button>
    </Stack>
  );
}
