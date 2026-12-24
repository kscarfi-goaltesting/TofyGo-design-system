import { Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'soft-is-extra': {
    do: (
      <Stack gap="xs">
        <Text strong>Listen, then say the word.</Text>
        <Text size="helper" tone="soft">
          You can try again.
        </Text>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Text size="helper" tone="soft">
          Listen, then say the word.
        </Text>
        <Text strong>You can try again.</Text>
      </Stack>
    ),
  },
  'word-stands-out': {
    do: (
      <Stack gap="xs">
        <Text size="word">umbrella</Text>
        <Text>I need an umbrella.</Text>
      </Stack>
    ),
    dont: <Text>Today’s word is umbrella, as in: I need an umbrella.</Text>,
  },
  'one-idea': {
    do: (
      <Stack gap="xs">
        <Text>Listen to the word.</Text>
        <Text>Then pick the picture.</Text>
      </Stack>
    ),
    dont: <Text>After you listen to the word, look at the pictures below and pick the one that matches it.</Text>,
  },
} satisfies RuleExamples;
