import { AudioButton, Card, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'word-near': {
    do: (
      <Card>
        <Stack gap="sm" align="center">
          <Text size="word">hat</Text>
          <AudioButton text="hat" size="md" />
        </Stack>
      </Card>
    ),
    dont: (
      <Stack gap="sm" align="stretch">
        <Card>
          <Stack align="center">
            <Text size="word">hat</Text>
          </Stack>
        </Card>
        <Card>
          <Stack align="center">
            <AudioButton text="hat" size="md" />
          </Stack>
        </Card>
      </Stack>
    ),
  },
  'slow-small': {
    do: (
      <Stack direction="horizontal" gap="md" align="center">
        <AudioButton text="umbrella" />
        <AudioButton text="umbrella" slow />
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="md" align="center">
        <AudioButton text="umbrella" />
        <AudioButton text="umbrella" />
      </Stack>
    ),
  },
  'hide-answer': {
    do: (
      <Stack gap="xs" align="center">
        <AudioButton text="umbrella" label="Listen to the word" size="md" />
        <Text size="helper">Listen to the word, button</Text>
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="center">
        <AudioButton text="umbrella" size="md" />
        <Text size="helper">Listen: umbrella, button</Text>
      </Stack>
    ),
  },
} satisfies RuleExamples;
