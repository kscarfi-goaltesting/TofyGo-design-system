import { AlertIcon, CheckCircleIcon, NotYetIcon } from '@tofygo/icons';
import { Badge, Card, Heading, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'say-it': {
    do: (
      <Stack direction="horizontal" gap="xs" wrap>
        <Badge>Reading</Badge>
        <Badge tone="correct" icon={CheckCircleIcon}>
          Done
        </Badge>
      </Stack>
    ),
    dont: <Badge tone="correct">Reading</Badge>,
  },
  'one-strong': {
    do: (
      <Stack direction="horizontal" gap="xs" wrap>
        <Badge tone="primary" emphasis="strong">
          New
        </Badge>
        <Badge>Reading</Badge>
        <Badge>12 pages</Badge>
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="xs" wrap>
        <Badge tone="primary" emphasis="strong">
          New
        </Badge>
        <Badge tone="correct" emphasis="strong">
          Reading
        </Badge>
        <Badge tone="accent" emphasis="strong">
          12 pages
        </Badge>
      </Stack>
    ),
  },
  'two-words': {
    do: (
      <Card size="md">
        <Stack gap="xs">
          <Badge>Listening</Badge>
          <Heading level={3}>At the market</Heading>
          <Text size="helper">Put your headphones on first.</Text>
        </Stack>
      </Card>
    ),
    dont: (
      <Card size="md">
        <Stack gap="xs">
          <Badge>Listening, put your headphones on first</Badge>
          <Heading level={3}>At the market</Heading>
        </Stack>
      </Card>
    ),
  },
  'kind-status': {
    do: (
      <Badge tone="not-yet" icon={NotYetIcon}>
        Not yet
      </Badge>
    ),
    dont: (
      <Badge tone="critical" icon={AlertIcon}>
        Incomplete
      </Badge>
    ),
  },
} satisfies RuleExamples;
