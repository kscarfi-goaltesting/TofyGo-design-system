import type { ProcessFrame } from '@tofygo/core';
import { ProcessFrames, Stack, Text } from '@tofygo/ui';
import { lakeVan } from '../../media/index.ts';
import type { RuleExamples } from '../../doc.ts';

const river: ProcessFrame = { id: 'river', source: lakeVan[0], alt: 'A river runs past a tall mountain', caption: 'A river ran through the valley.' };
const wall: ProcessFrame = { id: 'wall', source: lakeVan[2], alt: 'Dark rock stops the river', caption: 'The rock stopped the water.' };

export default {
  'no-number': {
    do: <ProcessFrames label="Put them in order" frames={[wall, river]} answer={['river', 'wall']} />,
    dont: <ProcessFrames label="Put them in order" frames={[{ ...wall, caption: '2. The rock stopped the water.' }, { ...river, caption: '1. A river ran here.' }]} answer={['river', 'wall']} />,
  },
  'buttons-stay': {
    do: <ProcessFrames label="Put them in order" frames={[wall, river]} answer={['river', 'wall']} />,
    dont: (
      <Stack gap="xs">
        <Text size="helper">Drag the pictures.</Text>
        <ProcessFrames label="Pictures" frames={[wall, river].map(({ caption: _caption, ...frame }) => frame)} />
      </Stack>
    ),
  },
  'same-shape': {
    do: <ProcessFrames label="How the lake was made" frames={[river, wall]} />,
    dont: <ProcessFrames label="How the lake was made" frames={[{ ...river, caption: 'A river ran through the valley a very long time ago, before people lived here.' }, { ...wall, caption: 'Rock.' }]} />,
  },
} satisfies RuleExamples;
