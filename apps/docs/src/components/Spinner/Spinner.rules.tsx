import { Card, Spinner, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'say-what': {
    do: (
      <Stack align="center" gap="xs">
        <Spinner delayed={false} label="" />
        <Text>Packing…</Text>
      </Stack>
    ),
    dont: (
      <Stack align="center">
        <Spinner delayed={false} />
      </Stack>
    ),
  },
  'one-at-a-time': {
    do: (
      <Card>
        <Stack align="center" gap="xs">
          <Spinner delayed={false} label="" />
          <Text>Getting your words…</Text>
        </Stack>
      </Card>
    ),
    dont: (
      <Stack gap="xs">
        {[1, 2, 3].map((id) => (
          <Card key={id} size="md">
            <Spinner delayed={false} size="sm" />
          </Card>
        ))}
      </Stack>
    ),
  },
  'no-percent': {
    do: (
      <Stack align="center" gap="xs">
        <Spinner delayed={false} label="" />
        <Text>Almost there…</Text>
      </Stack>
    ),
    dont: (
      <Stack align="center" gap="xs">
        <Spinner delayed={false} label="" />
        <Text>43%</Text>
      </Stack>
    ),
  },
} satisfies RuleExamples;
