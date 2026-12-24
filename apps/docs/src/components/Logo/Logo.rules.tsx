import { Card, Heading, Logo, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'space': {
    do: (
      <Stack gap="md" align="start">
        <Logo />
        <Text>English on the road</Text>
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="none" align="center">
        <Logo />
        <Text>English on the road</Text>
      </Stack>
    ),
  },
  'once': {
    do: (
      <Stack gap="md" align="stretch">
        <Logo size="sm" />
        <Card>
          <Text>Your train leaves at 9.</Text>
        </Card>
      </Stack>
    ),
    dont: (
      <Stack gap="md" align="stretch">
        <Logo size="sm" />
        <Card>
          <Stack gap="xs" align="start">
            <Logo size="sm" />
            <Text>Your train leaves at 9.</Text>
          </Stack>
        </Card>
      </Stack>
    ),
  },
  'typed': {
    do: <Logo />,
    dont: <Heading level={2}>TofyGo</Heading>,
  },
} satisfies RuleExamples;
