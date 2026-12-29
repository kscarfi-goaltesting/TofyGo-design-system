import { Card, Image, Stack, Text, WordCard } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';
import { pictures, words } from '../../media/index.ts';

export default {
  'same-art': {
    do: (
      <Stack direction="horizontal" gap="sm">
        <WordCard text="hat" word="hat" />
        <WordCard text="hat" word="hat" status="correct" />
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="sm">
        <WordCard text="hat" word="hat" />
        <WordCard text="hat" source={pictures.museum} />
      </Stack>
    ),
  },
  'one-word': {
    do: <WordCard text="key" word="key" />,
    dont: <WordCard text="key: you open a door with this small thing" word="key" />,
  },
  'word-below': {
    do: <WordCard text="tea" word="tea" onPress={() => {}} />,
    dont: (
      <Card size="md">
        <Stack direction="horizontal" gap="sm" align="center">
          <Text>clock</Text>
          <Image source={words.clock} alt="" width="xs" />
        </Stack>
      </Card>
    ),
  },
} satisfies RuleExamples;
