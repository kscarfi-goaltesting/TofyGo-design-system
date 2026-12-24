import { Badge, Button, HintButton, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'no-answer': {
    do: <HintButton defaultOpen hint="Look at the sky in the picture." />,
    dont: <HintButton defaultOpen hint="The answer is “rainy”." />,
  },
  'no-price': {
    do: <HintButton hint="Look at the sky in the picture." />,
    dont: (
      <Stack direction="horizontal" gap="xs" align="center">
        <HintButton hint="Look at the sky in the picture." />
        <Badge>2 left</Badge>
      </Stack>
    ),
  },
  quiet: {
    do: (
      <Stack gap="sm">
        <HintButton hint="Look at the sky in the picture." />
        <Button>Check</Button>
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <Button>Show a hint</Button>
        <Button>Check</Button>
      </Stack>
    ),
  },
} satisfies RuleExamples;
