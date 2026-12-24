import { Image, Stack, Surface, Text } from '@tofygo/ui';
import { scenes, words } from '../../media/index.ts';
import type { RuleExamples } from '../../doc.ts';

export default {
  'alt': {
    do: <Image source="" alt="A red umbrella" />,
    dont: <Image source="" alt="IMG_2041.png" />,
  },
  'whole': {
    do: <Image source={words.umbrella} alt="An umbrella" ratio="16:9" fit="contain" />,
    dont: <Image source={words.umbrella} alt="An umbrella" ratio="16:9" />,
  },
  'no-text': {
    do: (
      <Stack gap="xs">
        <Image source={scenes.istanbul} alt="Istanbul by the sea" ratio="16:9" />
        <Text size="label">Istanbul</Text>
      </Stack>
    ),
    dont: (
      <Surface tone="lilac" rounded padding="none">
        <Image source={scenes.istanbul} alt="Istanbul by the sea" ratio="16:9" fallback={null} />
        <Text size="helper">Istanbul</Text>
      </Surface>
    ),
  },
} satisfies RuleExamples;
