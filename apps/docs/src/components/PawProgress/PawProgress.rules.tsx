import { Card, LessonProgress, PawProgress, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const two = { reading: true, listening: true };

export default {
  'four-skills': {
    do: (
      <Card>
        <Stack gap="md" align="stretch">
          <LessonProgress value={2} total={5} />
          <PawProgress skills={two} />
        </Stack>
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="xs">
          <PawProgress skills={two} />
          <Text>Question 2 of 5</Text>
        </Stack>
      </Card>
    ),
  },
  'no-percent': {
    do: <PawProgress skills={two} size="lg" />,
    dont: (
      <Stack gap="xs" align="center">
        <PawProgress skills={two} size="lg" />
        <Text strong>50%</Text>
      </Stack>
    ),
  },
  'one-next': {
    do: <PawProgress skills={two} current="speaking" size="lg" showLabels />,
    dont: (
      <Stack gap="xs" align="center">
        <PawProgress skills={two} size="lg" />
        <Text strong>Do speaking now! Then writing!</Text>
      </Stack>
    ),
  },
  'labels': {
    do: <PawProgress skills={two} size="lg" showLabels />,
    dont: <PawProgress skills={two} size="lg" />,
  },
} satisfies RuleExamples;
