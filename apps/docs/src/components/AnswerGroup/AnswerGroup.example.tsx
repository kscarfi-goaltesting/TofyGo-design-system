import { useAnswerFlow } from '@tofygo/core';
import { AnswerGroup, FeedbackBar, Stack, Text } from '@tofygo/ui';

const options = [
  { value: 'cat', label: 'a cat' },
  { value: 'dog', label: 'a dog' },
  { value: 'bird', label: 'a bird' },
];

export default function Example() {
  const flow = useAnswerFlow({ answer: 'cat', hasHint: true });
  return (
    <Stack gap="none">
      <Stack gap="md" padding="md">
        <Text size="question">Which one says “meow”?</Text>
        <AnswerGroup label="Which one says meow?" options={options} flow={flow} />
      </Stack>
      <FeedbackBar kind={flow.feedback} playKey={flow.attempts} message={flow.feedback === 'hint' ? 'It has soft paws.' : undefined} onAction={flow.proceed} />
    </Stack>
  );
}
