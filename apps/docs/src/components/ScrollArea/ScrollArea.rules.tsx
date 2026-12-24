import { AnswerGroup, Card, ScrollArea, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const words = (count: number, gap: 'xs' | 'sm') => (
  <Stack gap={gap}>
    {['apple', 'bicycle', 'bottle', 'bread', 'camera', 'clock', 'key', 'map', 'orange'].slice(0, count).map((word) => (
      <Text key={word}>{word}</Text>
    ))}
  </Stack>
);
const options = [
  { value: 'cat', label: 'A cat' },
  { value: 'dog', label: 'A dog' },
];

export default {
  'cut-a-line': {
    do: (
      <Card size="md">
        <ScrollArea label="Words" maxHeight="sm">
          {words(9, 'sm')}
        </ScrollArea>
      </Card>
    ),
    dont: <Card size="md">{words(4, 'sm')}</Card>,
  },
  'one-scroll': {
    do: (
      <ScrollArea label="Words" maxHeight="sm">
        {words(9, 'sm')}
      </ScrollArea>
    ),
    dont: (
      <Stack direction="horizontal" gap="sm">
        <Stack grow>
          <ScrollArea label="Words" maxHeight="sm">
            {words(9, 'sm')}
          </ScrollArea>
        </Stack>
        <Stack grow>
          <ScrollArea label="More words" maxHeight="sm">
            {words(9, 'sm')}
          </ScrollArea>
        </Stack>
      </Stack>
    ),
  },
  'not-main': {
    do: (
      <Stack gap="sm">
        <Text size="question">What is on the bench?</Text>
        <AnswerGroup label="What is on the bench?" options={options} />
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
