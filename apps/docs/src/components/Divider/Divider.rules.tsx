import { Card, Divider, Heading, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'between-groups': {
    do: (
      <Card size="md">
        <Stack gap="xs">
          <Text>Platform</Text>
          <Text>Ticket</Text>
          <Divider />
          <Text>Bread</Text>
          <Text>Apple</Text>
        </Stack>
      </Card>
    ),
    dont: (
      <Card size="md">
        <Stack gap="xs">
          <Text>Platform</Text>
          <Divider />
          <Text>Ticket</Text>
          <Divider />
          <Text>Bread</Text>
          <Divider />
          <Text>Apple</Text>
        </Stack>
      </Card>
    ),
  },
  'space-between-cards': {
    do: (
      <Stack gap="sm">
        <Card size="md">
          <Text strong>Reading</Text>
        </Card>
        <Card size="md">
          <Text strong>Listening</Text>
        </Card>
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <Card size="md">
          <Text strong>Reading</Text>
        </Card>
        <Divider />
        <Card size="md">
          <Text strong>Listening</Text>
        </Card>
      </Stack>
    ),
  },
  'heading-tells': {
    do: (
      <Card size="md">
        <Stack gap="xs">
          <Text>Get off at the second stop.</Text>
          <Divider />
          <Heading level={3}>Words for today</Heading>
          <Text>Platform, ticket</Text>
        </Stack>
      </Card>
    ),
    dont: (
      <Card size="md">
        <Stack gap="xs">
          <Text>Get off at the second stop.</Text>
          <Divider />
          <Text>Platform, ticket</Text>
        </Stack>
      </Card>
    ),
  },
  'line-not-sign': {
    do: (
      <Stack direction="horizontal" gap="sm">
        <Text strong>Istanbul</Text>
        <Divider orientation="vertical" />
        <Text strong>12 pages</Text>
      </Stack>
    ),
    dont: <Text strong>Istanbul | 12 pages</Text>,
  },
} satisfies RuleExamples;
