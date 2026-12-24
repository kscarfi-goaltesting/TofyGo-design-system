import { useState } from 'react';
import { AnswerOption, Button, Stack } from '@tofygo/ui';

export default function Example() {
  const [answer, setAnswer] = useState<string | null>(null);
  const status = (value: string) => (answer !== value ? 'idle' : value === 'key' ? 'correct' : 'not-yet');
  return (
    <Stack gap="xs">
      <AnswerOption value="hat" label="a hat" word="hat" status={status('hat')} onChoose={setAnswer} />
      <AnswerOption value="key" label="a key" word="key" status={status('key')} onChoose={setAnswer} />
      <Button variant="quiet" onPress={() => setAnswer(null)}>
        Start again
      </Button>
    </Stack>
  );
}
