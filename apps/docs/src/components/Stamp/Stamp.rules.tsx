import { Stack, Stamp, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'tilt': {
    do: (
      <Stack direction="horizontal" gap="md">
        <Stamp city="istanbul" />
        <Stamp city="london" />
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="md">
        <Stamp city="istanbul" tilt={0} />
        <Stamp city="london" tilt={0} />
      </Stack>
    ),
  },
  'empty': {
    do: (
      <Stack gap="xs" align="center">
        <Stamp city="tokyo" state="empty" decorative />
        <Text strong>Tokyo</Text>
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="center">
        <Stamp city="tokyo" state="empty" decorative />
        <Text strong>Missing</Text>
      </Stack>
    ),
  },
  'one-new': {
    do: (
      <Stack gap="md" align="center">
        <Stamp city="tokyo" size="lg" />
        <Stack direction="horizontal" gap="md">
          <Stamp city="istanbul" />
          <Stamp city="london" />
        </Stack>
      </Stack>
    ),
    dont: (
      <Stack gap="md" align="center">
        <Stamp city="tokyo" size="lg" />
        <Stamp city="istanbul" size="lg" />
        <Stamp city="london" size="lg" />
      </Stack>
    ),
  },
} satisfies RuleExamples;
