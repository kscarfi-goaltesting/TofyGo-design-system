import type { ListItemSize } from '@ds/core';
import { AnswerGroup, Card, List, ListItem, ScrollArea, Stack, Text } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

/** `md` satırda alanın sonu dördüncü kelimenin ortasına, `lg` satırda tam iki satırın arasına gelir. */
const words = (size: ListItemSize = 'md') => (
  <List>
    {['apple', 'bicycle', 'bottle', 'bread', 'camera', 'clock', 'key', 'map', 'orange'].map((word) => (
      <ListItem key={word} size={size} title={word} />
    ))}
  </List>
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
      <Card>
        <ScrollArea label="Words" maxHeight="sm">
          {words()}
        </ScrollArea>
      </Card>
    ),
    dont: (
      <Card>
        <ScrollArea label="Words" maxHeight="sm">
          {words('lg')}
        </ScrollArea>
      </Card>
    ),
  },
  'one-scroll': {
    do: (
      <ScrollArea label="Words" maxHeight="sm">
        {words()}
      </ScrollArea>
    ),
    dont: (
      <Stack direction="horizontal" gap="sm">
        <Stack grow>
          <ScrollArea label="Words" maxHeight="sm">
            {words()}
          </ScrollArea>
        </Stack>
        <Stack grow>
          <ScrollArea label="More words" maxHeight="sm">
            {words()}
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
          {words()}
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
