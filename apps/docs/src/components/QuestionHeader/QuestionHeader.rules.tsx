import { Heading, QuestionHeader, Stack, Text, CharacterStage } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const listen = () => {};

export default {
  short: {
    do: <QuestionHeader onListen={listen}>Where is the cat?</QuestionHeader>,
    dont: <QuestionHeader onListen={listen}>Look at the picture carefully and choose the place where you can see the cat</QuestionHeader>,
  },
  'no-character': {
    do: <QuestionHeader onListen={listen}>What is the talk about?</QuestionHeader>,
    dont: (
      <Stack direction="horizontal" gap="sm" align="center">
        <CharacterStage motion="point" size="sm" alt="" paused />
        <QuestionHeader>What is the talk about?</QuestionHeader>
      </Stack>
    ),
  },
  font: {
    do: <QuestionHeader>Which one is an apple?</QuestionHeader>,
    dont: <Heading level={2}>Which one is an apple?</Heading>,
  },
  'listen-again': {
    do: <QuestionHeader onListen={listen}>What does he buy?</QuestionHeader>,
    dont: (
      <Stack gap="xs">
        <QuestionHeader onListen={listen}>What does he buy?</QuestionHeader>
        <Text size="helper">You can listen 2 more times.</Text>
      </Stack>
    ),
  },
} satisfies RuleExamples;
