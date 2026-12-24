import { SpeechBubble, Stack, Text, TofyStage } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'two-sentences': {
    do: <SpeechBubble>Look again. Who has an umbrella?</SpeechBubble>,
    dont: <SpeechBubble>Look at the picture again. There are four people in the street. One of them has something for the rain. Can you see who it is?</SpeechBubble>,
  },
  'next-to-tofy': {
    do: (
      <Stack direction="horizontal" gap="none" align="center">
        <TofyStage motion="speak" size="sm" alt="" paused />
        <SpeechBubble>Ready for Istanbul?</SpeechBubble>
      </Stack>
    ),
    dont: (
      <Stack gap="xl">
        <TofyStage motion="speak" size="sm" alt="" paused />
        <SpeechBubble>Ready for Istanbul?</SpeechBubble>
      </Stack>
    ),
  },
  'only-tofy': {
    do: <Text>Your report comes every Monday.</Text>,
    dont: <SpeechBubble>Your report comes every Monday.</SpeechBubble>,
  },
} satisfies RuleExamples;
