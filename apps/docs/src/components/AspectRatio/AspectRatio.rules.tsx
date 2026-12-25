import type { ImageRatio } from '@ds/core';
import { AspectRatio, Image, Stack, Surface, Text } from '@ds/ui';
import { words } from '../../media/index.ts';
import type { RuleExamples } from '../../doc.ts';

const pair = (first: ImageRatio, second: ImageRatio) => (
  <Stack direction="horizontal" gap="sm" align="start">
    {[first, second].map((ratio, index) => (
      <Stack key={index} gap="xs" grow>
        <AspectRatio ratio={ratio}>
          <Surface tone={index ? 'notice' : 'calm'} rounded>
            {null}
          </Surface>
        </AspectRatio>
        <Text size="label">{index ? 'London' : 'Istanbul'}</Text>
      </Stack>
    ))}
  </Stack>
);

export default {
  'one-ratio': { do: pair('4:3', '4:3'), dont: pair('4:3', '1:1') },
  'fits': {
    do: <Image source={words.apple} alt="An apple" ratio="1:1" fit="contain" />,
    dont: <Image source={words.apple} alt="An apple" ratio="16:9" />,
  },
  'not-text': {
    do: (
      <Surface tone="calm" rounded>
        <Text>Deniz has a small suitcase.</Text>
      </Surface>
    ),
    dont: (
      <AspectRatio ratio="1:1">
        <Surface tone="calm" rounded>
          <Text>Deniz has a small suitcase.</Text>
        </Surface>
      </AspectRatio>
    ),
  },
} satisfies RuleExamples;
