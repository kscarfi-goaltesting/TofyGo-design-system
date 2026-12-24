import { LessonProgress, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'only-forward': {
    do: (
      <Stack gap="xs">
        <Text size="helper">Not yet. Listen once more.</Text>
        <LessonProgress value={6} total={10} />
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Text size="helper">Not yet. Back one step.</Text>
        <LessonProgress value={5} total={10} />
      </Stack>
    ),
  },
  'numbers-not-percent': {
    do: <LessonProgress value={6} total={10} />,
    dont: (
      <Stack gap="xs">
        <LessonProgress value={6} total={10} />
        <Text strong>60% complete</Text>
      </Stack>
    ),
  },
  'one-bar': {
    do: (
      <Stack gap="xs">
        <LessonProgress value={3} total={8} />
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <LessonProgress value={3} total={8} />
        <LessonProgress value={12} total={40} label="City" />
      </Stack>
    ),
  },
} satisfies RuleExamples;
