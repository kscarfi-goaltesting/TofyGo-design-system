import { AnswerGroup, AnswerOption, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const choose = () => undefined;
const option = (label: string, word?: 'hat' | 'key' | 'apple') => ({ value: label, label, ...(word ? { word } : {}) });

export default {
  'not-yet-first': {
    do: (
      <Stack gap="xs">
        <AnswerOption value="dog" label="a dog" status="not-yet" />
        <AnswerOption value="cat" label="a cat" onChoose={choose} />
        <AnswerOption value="bird" label="a bird" onChoose={choose} />
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <AnswerOption value="dog" label="a dog" status="not-yet" />
        <AnswerOption value="cat" label="a cat" status="revealed" />
        <AnswerOption value="bird" label="a bird" status="disabled" />
      </Stack>
    ),
  },
  'few-options': {
    do: <AnswerGroup label="Which one is a cat?" answer="a cat" options={['a cat', 'a dog', 'a bird'].map((label) => option(label))} />,
    dont: <AnswerGroup label="Which one is a cat?" answer="a cat" options={['a cat', 'a dog', 'a bird', 'a fish', 'a bear', 'a rabbit'].map((label) => option(label))} />,
  },
  'same-kind': {
    do: <AnswerGroup label="What can you wear?" answer="a hat" options={[option('a hat', 'hat'), option('a key', 'key'), option('an apple', 'apple')]} />,
    dont: <AnswerGroup label="What can you wear?" answer="a hat" options={[option('a hat', 'hat'), option('a key'), option('an apple')]} />,
  },
} satisfies RuleExamples;
