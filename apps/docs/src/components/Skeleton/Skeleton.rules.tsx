import { Card, Heading, Skeleton, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const Heard = ({ children }: { children: string }) => (
  <Text size="helper" tone="soft">
    {`Heard: ${children}`}
  </Text>
);

export default {
  'same-shape': {
    do: <Skeleton shape="row" count={2} />,
    dont: <Skeleton shape="image" />,
  },
  'one-label': {
    do: (
      <Stack gap="xs">
        <Skeleton shape="row" count={2} />
        <Heard>Loading reports</Heard>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Skeleton shape="row" count={2} />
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
          <Skeleton shape="heading" />
          <Skeleton count={2} />
        </Stack>
      </Card>
    ),
  },
} satisfies RuleExamples;
