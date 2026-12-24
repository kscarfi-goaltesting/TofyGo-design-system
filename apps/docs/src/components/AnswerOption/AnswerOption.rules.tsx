import { AnswerOption, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const choose = () => undefined;

export default {
  'similar-length': {
    do: (
      <Stack gap="xs">
        <AnswerOption value="a" label="She has a hat." onChoose={choose} />
        <AnswerOption value="b" label="She has a key." onChoose={choose} />
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <AnswerOption value="a" label="A hat." onChoose={choose} />
        <AnswerOption value="b" label="She has a small key in her left hand." onChoose={choose} />
      </Stack>
    ),
  },
  'word-with-picture': {
    do: (
      <Stack gap="xs">
        <AnswerOption value="hat" label="a hat" word="hat" onChoose={choose} />
        <AnswerOption value="key" label="a key" word="key" onChoose={choose} />
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <AnswerOption value="hat" label="1" word="hat" onChoose={choose} />
        <AnswerOption value="key" label="2" word="key" onChoose={choose} />
      </Stack>
    ),
  },
  'no-trick': {
    do: (
      <Stack gap="xs">
        <AnswerOption value="a" label="a hat" status="not-yet" />
        <AnswerOption value="b" label="a key" onChoose={choose} />
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <AnswerOption value="a" label="a hat" status="disabled" />
        <AnswerOption value="b" label="a key" onChoose={choose} />
      </Stack>
    ),
  },
} satisfies RuleExamples;
