import { SpeakButton, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const nothing = () => {};
const base = { text: 'I like cats.', size: 'lg', onStart: nothing, onStop: nothing } as const;

export default {
  'no-score': {
    do: <SpeakButton {...base} phase="heard" />,
    dont: (
      <Stack gap="xs" align="center">
        <SpeakButton {...base} phase="heard" />
        <Text strong>Pronunciation: 6 / 10</Text>
      </Stack>
    ),
  },
  'other-way': {
    do: <SpeakButton {...base} phase="denied" onSkip={nothing} />,
    dont: <SpeakButton {...base} phase="denied" />,
  },
  'sentence-near': {
    do: (
      <Stack gap="sm" align="center">
        <Text size="question">I like cats.</Text>
        <SpeakButton {...base} phase="idle" />
      </Stack>
    ),
    dont: <SpeakButton {...base} phase="idle" />,
  },
} satisfies RuleExamples;
