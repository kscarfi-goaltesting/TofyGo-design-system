import { Card, Heading, Skeleton, Stack, Text } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const Heard = ({ children }: { children: string }) => (
  <Text size="helper" tone="soft">
    {`Heard: ${children}`}
  </Text>
);

export default {
  'same-shape': {
    do: <Skeleton kind="row" count={2} />,
    dont: <Skeleton kind="image" />,
  },
  'one-label': {
    do: (
      <Stack gap="xs">
        <Skeleton kind="row" count={2} />
        <Heard>Loading reports</Heard>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Skeleton kind="row" count={2} />
        <Heard>Loading, loading, loading, loading</Heard>
      </Stack>
    ),
  },
  'known': {
    do: (
      <Card>
        <Stack gap="sm">
          <Heading level={3}>Reports</Heading>
          <Skeleton count={2} />
        </Stack>
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="sm">
          <Skeleton kind="heading" />
          <Skeleton count={2} />
        </Stack>
      </Card>
    ),
  },
} satisfies RuleExamples;
