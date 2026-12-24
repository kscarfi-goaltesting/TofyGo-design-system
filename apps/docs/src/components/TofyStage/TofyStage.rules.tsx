import { SmileIcon } from '@tofygo/icons';
import { AnswerOption, FeedbackBar, Icon, Stack, Text, TofyStage } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const choose = () => undefined;

export default {
  'after-the-answer': {
    do: (
      <Stack gap="sm">
        <AnswerOption value="a" label="a cat" status="correct" />
        <FeedbackBar kind="correct" onAction={choose} />
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <TofyStage motion="point" size="sm" paused alt="" />
        <AnswerOption value="a" label="a cat" onChoose={choose} />
        <AnswerOption value="b" label="a dog" onChoose={choose} />
      </Stack>
    ),
  },
  'one-tofy': {
    do: (
      <Stack align="center">
        <TofyStage motion="hello" size="md" alt="" />
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="none" justify="center">
        <TofyStage motion="hello" size="sm" paused alt="" />
        <TofyStage motion="jump" size="sm" paused alt="" />
      </Stack>
    ),
  },
  'big-enough': {
    do: (
      <Stack align="center" gap="xs">
        <TofyStage motion="breathe" size="sm" paused alt="" />
        <Text strong>No stamps yet. Where first?</Text>
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="xs" justify="center">
        <Icon icon={SmileIcon} tone="primary" />
        <Text strong>Tofy says hi</Text>
      </Stack>
    ),
  },
} satisfies RuleExamples;
