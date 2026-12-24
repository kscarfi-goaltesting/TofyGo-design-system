import { AnswerGroup, Card, ScrollArea, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const words = (count: number) => (
  <Stack gap="xs">
    {['apple', 'bicycle', 'bottle', 'bread', 'camera', 'clock', 'key', 'map', 'orange'].slice(0, count).map((word) => (
      <Text key={word} size="label">
        {word}
      </Text>
    ))}
  </Stack>
);
const options = [
  { value: 'cat', label: 'A cat' },
  { value: 'dog', label: 'A dog' },
  { value: 'bird', label: 'A bird' },
  { value: 'fish', label: 'A fish' },
];

export default {
  'cut-a-line': {
    do: (
      <Card size="md">
        <ScrollArea label="Words" maxHeight="sm">
          {words(9)}
        </ScrollArea>
      </Card>
    ),
    dont: <Card size="md">{words(6)}</Card>,
  },
  'one-scroll': {
    do: (
      <ScrollArea label="Words" maxHeight="sm">
        {words(9)}
      </ScrollArea>
    ),
    dont: (
      <Stack direction="horizontal" gap="sm">
        <Stack grow>
          <ScrollArea label="Words" maxHeight="sm">
            {words(9)}
          </ScrollArea>
        </Stack>
        <Stack grow>
          <ScrollArea label="More words" maxHeight="sm">
            {words(9)}
          </ScrollArea>
        </Stack>
      </Stack>
    ),
  },
  'not-main': {
    do: (
      <Stack gap="sm">
        <Text size="question">Read the words.</Text>
        <ScrollArea label="Words" maxHeight="sm">
          {words(9)}
        </ScrollArea>
      </Stack>
    ),
    dont: (
      <ScrollArea label="Question" maxHeight="sm">
        <Stack gap="sm">
          <Text size="question">What is on the bench?</Text>
          <AnswerGroup label="What is on the bench?" options={options} />
        </Stack>
      </ScrollArea>
    ),
  },
} satisfies RuleExamples;
