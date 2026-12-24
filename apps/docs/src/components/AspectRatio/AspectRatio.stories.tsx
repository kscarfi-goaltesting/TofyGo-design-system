import { imageRatios } from '@tofygo/core';
import { AspectRatio, Grid, Stack, Surface, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'aspect-ratio',
  title: 'Bileşenler/Yazı ve düzen/AspectRatio',
  component: AspectRatio,
  args: {
    children: (
      <Surface tone="lilac" paw="bottom-right" rounded>
        <Text size="word">4:3</Text>
      </Surface>
    ),
  },
} satisfies Meta<typeof AspectRatio>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Uzun yazı kesilmez, kap uzar. */
export const LongText: Story = {
  args: {
    ratio: '16:9',
    children: (
      <Surface tone="morning" rounded>
        <Text>The train leaves at nine. Deniz has a small suitcase, a map and a warm hat. Tofy has only one thing: a big smile.</Text>
      </Surface>
    ),
  },
};
/** Dört oran yan yana. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="sm">
      {imageRatios.map((ratio, index) => (
        <Stack key={ratio} gap="xs">
          <AspectRatio ratio={ratio}>
            <Surface tone={(['lilac', 'sun', 'mint', 'coral'] as const)[index]!} paw="bottom-right" rounded>
              <Text size="word">{ratio}</Text>
            </Surface>
          </AspectRatio>
        </Stack>
      ))}
    </Grid>
  ),
};
