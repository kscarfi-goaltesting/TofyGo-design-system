import { Button, InkCounter, Stack, TaskStars, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'only-up': {
    do: <InkCounter value={24} size="lg" />,
    dont: (
      <Stack gap="xs">
        <InkCounter value={22} size="lg" />
        <Text>2 drops gone</Text>
      </Stack>
    ),
  },
  'no-price': {
    do: <InkCounter value={24} size="lg" />,
    dont: (
      <Stack direction="horizontal" gap="md" align="center">
        <InkCounter value={24} size="lg" />
        <Button size="sm">Buy</Button>
      </Stack>
    ),
  },
  'calm': {
    do: <InkCounter value={24} />,
    dont: (
      <Stack direction="horizontal" gap="sm" align="center">
        <InkCounter value={24} size="sm" />
        <TaskStars value={3} size="sm" />
        <Text strong>23 days</Text>
      </Stack>
    ),
  },
} satisfies RuleExamples;
