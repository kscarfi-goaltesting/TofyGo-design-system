import { SpeechBubble, Stack, Text, CharacterStage } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'two-sentences': {
    do: <SpeechBubble>Look again. Who has an umbrella?</SpeechBubble>,
    dont: <SpeechBubble>Look at the picture again. There are four people in the street. One of them has something for the rain. Can you see who it is?</SpeechBubble>,
  },
  'next-to-character': {
    do: (
      <Stack direction="horizontal" gap="none" align="center">
        <CharacterStage motion="speak" size="sm" alt="" paused />
        <SpeechBubble>Ready for Istanbul?</SpeechBubble>
      </Stack>
    ),
    dont: (
      <Stack gap="xl">
        <CharacterStage motion="speak" size="sm" alt="" paused />
        <SpeechBubble>Ready for Istanbul?</SpeechBubble>
      </Stack>
    ),
  },
  'only-character': {
    do: <Text>Your report comes every Monday.</Text>,
    dont: <SpeechBubble>Your report comes every Monday.</SpeechBubble>,
  },
} satisfies RuleExamples;
