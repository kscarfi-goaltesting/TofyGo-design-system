import { tofyMotionNames, tofyPoseNames, tofyStageSizes } from '@tofygo/core';
import { Stack, Text, TofyStage } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'tofy-stage',
  title: 'Bileşenler/Tofy/TofyStage',
  component: TofyStage,
  args: { motion: 'hello', size: 'lg' },
  parameters: { center: true },
} satisfies Meta<typeof TofyStage>;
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
        {tofyStageSizes.map((size) => (
          <TofyStage key={size} motion="hello" size={size} paused />
        ))}
      </Stack>
      <Stack direction="horizontal" wrap gap="sm">
        {tofyPoseNames.map((pose) => (
          <Stack key={pose} gap="xs" align="center">
            <TofyStage pose={pose} />
            <Text size="helper">{pose}</Text>
          </Stack>
        ))}
      </Stack>
      <Stack direction="horizontal" wrap gap="sm">
        {tofyMotionNames.map((motion) => (
          <Stack key={motion} gap="xs" align="center">
            <TofyStage motion={motion} size="sm" paused />
            <Text size="helper">{motion}</Text>
          </Stack>
        ))}
      </Stack>
    </Stack>
  ),
};
