import { LearningImage, Stack, Text, CharacterStage } from '@ds/ui';
import { pictures } from '../../media/index.ts';
import type { RuleExamples } from '../../doc.ts';

export default {
  'alt-keeps-answer': {
    do: (
      <Stack gap="xs">
        <LearningImage size="md" word="umbrella" alt="Something for rainy days" />
        <Text size="helper">alt: Something for rainy days</Text>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <LearningImage size="md" word="umbrella" alt="An umbrella" />
        <Text size="helper">alt: An umbrella</Text>
      </Stack>
    ),
  },
  'one-sentence': {
    do: <LearningImage size="md" source={pictures.antNest} alt="Rooms and tunnels under the ground" caption="Ants live in rooms under the ground." />,
    dont: (
      <LearningImage
        size="md"
        source={pictures.antNest}
        alt="Rooms and tunnels under the ground"
        caption="Ants live in rooms under the ground. Some rooms keep food, some rooms keep eggs, and one room is for the queen."
      />
    ),
  },
  'one-picture': {
    do: <LearningImage size="md" source={pictures.telescope} alt="A big white tube points at the sky" caption="It helps us see far away." />,
    dont: (
      <Stack direction="horizontal" gap="xs">
        <LearningImage size="md" source={pictures.telescope} alt="A big white tube points at the sky" caption="It helps us see far away." />
        <CharacterStage motion="point" size="sm" alt="" paused />
      </Stack>
    ),
  },
} satisfies RuleExamples;
