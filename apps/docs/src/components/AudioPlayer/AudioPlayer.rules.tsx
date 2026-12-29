import { AudioButton, AudioPlayer, Stack, Text } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const base = { title: 'The little seal', source: 'the-little-seal.mp3', transcript: 'Deniz has a small blue boat.', speeds: [1] };

export default {
  'long-only': {
    do: (
      <Stack gap="sm" align="center">
        <Text size="word">seal</Text>
        <AudioButton text="seal" />
      </Stack>
    ),
    dont: <AudioPlayer {...base} title="seal" transcript="seal" />,
  },
  'full-text': {
    do: (
      <Stack gap="xs">
        <Text strong>The little seal</Text>
        <Text>Deniz has a small blue boat. Every morning she sails to the island.</Text>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Text strong>The little seal</Text>
        <Text>A girl meets a seal.</Text>
      </Stack>
    ),
  },
  'plain-title': {
    do: <AudioPlayer {...base} />,
    dont: <AudioPlayer {...base} title="seal_final_2.mp3" />,
  },
  'record-keeps': {
    do: (
      <Stack gap="sm">
        <AudioPlayer {...base} />
        <AudioPlayer {...base} title="My story" tone="record" />
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <AudioPlayer {...base} tone="record" />
        <AudioPlayer {...base} title="My story" tone="record" />
      </Stack>
    ),
  },
} satisfies RuleExamples;
