import { characterMotionNames, characterPoseNames, characterStageSizes } from '@ds/core';
import { Stack, Text, CharacterStage } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'character-stage',
  title: 'Bileşenler/Tofy/CharacterStage',
  component: CharacterStage,
  args: { motion: 'hello', size: 'lg' },
  parameters: { center: true },
} satisfies Meta<typeof CharacterStage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Hello: Story = {};
export const Interactive: Story = { args: { interactive: true, motion: 'breathe' } };
export const Paused: Story = { args: { paused: true, motion: 'jump' } };
/** Önce selam verir, sonra pasaportu uzatır ve öyle kalır: karşılama ekranı. */
export const Pose: Story = { args: { motion: 'hello', pose: 'passport', size: 'xl' } };

/** Boylar, on bir poz ve 16 hareketin duran karesi. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      <Stack direction="horizontal" wrap gap="sm">
        {characterStageSizes.map((size) => (
          <CharacterStage key={size} motion="hello" size={size} paused />
        ))}
      </Stack>
      <Stack direction="horizontal" wrap gap="sm">
        {characterPoseNames.map((pose) => (
          <Stack key={pose} gap="xs" align="center">
            <CharacterStage pose={pose} />
            <Text size="helper">{pose}</Text>
          </Stack>
        ))}
      </Stack>
      <Stack direction="horizontal" wrap gap="sm">
        {characterMotionNames.map((motion) => (
          <Stack key={motion} gap="xs" align="center">
            <CharacterStage motion={motion} size="sm" paused />
            <Text size="helper">{motion}</Text>
          </Stack>
        ))}
      </Stack>
    </Stack>
  ),
};
