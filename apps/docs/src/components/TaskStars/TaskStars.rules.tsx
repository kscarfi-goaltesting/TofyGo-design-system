import { Card, Heading, Stack, TaskStars, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'after': {
    do: (
      <Card>
        <Stack gap="md" align="center">
          <Heading level={3}>Market day is done!</Heading>
          <TaskStars value={3} size="lg" />
        </Stack>
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="md">
          <TaskStars value={3} size="sm" />
          <Text strong>Which one is the apple?</Text>
        </Stack>
      </Card>
    ),
  },
  'no-comment': {
    do: <TaskStars value={3} size="lg" />,
    dont: (
      <Stack gap="xs" align="center">
        <TaskStars value={3} size="lg" />
        <Text>1 star missing</Text>
      </Stack>
    ),
  },
  'stars-once': {
    do: (
      <Stack gap="sm">
        <TaskStars value={4} />
        <TaskStars value={2} />
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <TaskStars value={4} animated />
        <TaskStars value={2} animated />
      </Stack>
    ),
  },
} satisfies RuleExamples;
