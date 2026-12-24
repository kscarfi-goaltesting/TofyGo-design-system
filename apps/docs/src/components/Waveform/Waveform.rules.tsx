import { Card, Stack, Text, Waveform } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'with-word': {
    do: (
      <Stack gap="xs" align="center">
        <Waveform state="listening" level={0.6} />
        <Text strong>I’m listening.</Text>
      </Stack>
    ),
    dont: (
      <Stack align="center">
        <Waveform state="listening" level={0.6} />
      </Stack>
    ),
  },
  'not-score': {
    do: (
      <Stack gap="xs" align="center">
        <Waveform state="listening" level={0.3} />
        <Text strong>I heard you.</Text>
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="center">
        <Waveform state="listening" level={0.3} />
        <Text strong>Speak louder! 3 / 10</Text>
      </Stack>
    ),
  },
  'one-wave': {
    do: (
      <Stack gap="xs" align="stretch">
        {['cat', 'dog', 'bird'].map((word) => (
          <Card key={word} size="md">
            <Stack direction="horizontal" justify="between" align="center">
              <Text strong>{word}</Text>
              {word === 'dog' && <Waveform state="playing" />}
            </Stack>
          </Card>
        ))}
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="stretch">
        {['cat', 'dog', 'bird'].map((word) => (
          <Card key={word} size="md">
            <Stack direction="horizontal" justify="between" align="center">
              <Text strong>{word}</Text>
              <Waveform state="playing" />
            </Stack>
          </Card>
        ))}
      </Stack>
    ),
  },
} satisfies RuleExamples;
