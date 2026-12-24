import { Heading, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'one-big': {
    do: (
      <Stack gap="xs">
        <Heading level={1}>My passport</Heading>
        <Text>Istanbul and London are in it.</Text>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Heading level={1}>My passport</Heading>
        <Heading level={1}>Istanbul and London</Heading>
      </Stack>
    ),
  },
  'name-not-sentence': {
    do: <Heading level={2}>Words from London</Heading>,
    dont: <Heading level={2}>These are all the words that you found while you were in London</Heading>,
  },
  'size-not-level': {
    do: (
      <Stack gap="xs">
        <Heading level={2} size="card">
          Stamps
        </Heading>
        <Text size="helper" tone="soft">
          level 2, size card
        </Text>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Heading level={5}>Stamps</Heading>
        <Text size="helper" tone="soft">
          level 5
        </Text>
      </Stack>
    ),
  },
} satisfies RuleExamples;
