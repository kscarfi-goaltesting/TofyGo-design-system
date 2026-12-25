import { Card, LessonProgress, SkillProgress, Stack, Text } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const two = { reading: true, listening: true };

export default {
  'four-skills': {
    do: (
      <Card>
        <Stack gap="md" align="stretch">
          <LessonProgress value={2} total={5} />
          <SkillProgress skills={two} />
        </Stack>
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="xs">
          <SkillProgress skills={two} />
          <Text>Question 2 of 5</Text>
        </Stack>
      </Card>
    ),
  },
  'no-percent': {
    do: <SkillProgress skills={two} size="lg" />,
    dont: (
      <Stack gap="xs" align="center">
        <SkillProgress skills={two} size="lg" />
        <Text strong>50%</Text>
      </Stack>
    ),
  },
  'one-next': {
    do: <SkillProgress skills={two} current="speaking" size="lg" showLabels />,
    dont: (
      <Stack gap="xs" align="center">
        <SkillProgress skills={two} size="lg" />
        <Text strong>Do speaking now! Then writing!</Text>
      </Stack>
    ),
  },
  'labels': {
    do: <SkillProgress skills={two} size="lg" showLabels />,
    dont: <SkillProgress skills={two} size="lg" />,
  },
} satisfies RuleExamples;
