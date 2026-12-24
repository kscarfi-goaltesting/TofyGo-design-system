import { Accordion, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'clear-names': {
    do: (
      <Accordion
        items={[
          { id: 'a', title: 'What is a task?', content: 'One small job.' },
          { id: 'b', title: 'Can I stop early?', content: 'Yes. Tofy keeps your place.' },
        ]}
      />
    ),
    dont: (
      <Accordion
        items={[
          { id: 'a', title: 'Part 1', content: 'One small job.' },
          { id: 'b', title: 'Part 2', content: 'Yes. Tofy keeps your place.' },
        ]}
      />
    ),
  },
  'not-steps': {
    do: (
      <Stack gap="xs">
        <Text>1. Open the notebook.</Text>
        <Text>2. Pick a word.</Text>
        <Text>3. Say it out loud.</Text>
      </Stack>
    ),
    dont: (
      <Accordion
        items={[
          { id: 'a', title: '1. Open the notebook', content: 'Text' },
          { id: 'b', title: '2. Pick a word', content: 'Text' },
          { id: 'c', title: '3. Say it out loud', content: 'Text' },
        ]}
      />
    ),
  },
  'flat': {
    do: <Accordion items={[{ id: 'a', title: 'What is a task?', content: 'One small job. You read, listen, speak or write.' }]} defaultValue={['a']} />,
    dont: (
      <Accordion
        items={[{ id: 'a', title: 'What is a task?', content: <Accordion items={[{ id: 'b', title: 'Reading', content: 'Text' }, { id: 'c', title: 'Listening', content: 'Text' }]} level={4} /> }]}
        defaultValue={['a']}
      />
    ),
  },
} satisfies RuleExamples;
