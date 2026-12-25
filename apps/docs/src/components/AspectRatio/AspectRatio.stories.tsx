import { imageRatios } from '@ds/core';
import { AspectRatio, Grid, Surface, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'aspect-ratio',
  title: 'Bileşenler/Yazı ve düzen/AspectRatio',
  component: AspectRatio,
  args: {
    children: (
      <Surface tone="calm" emblem="bottom-right" rounded>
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
      <Surface tone="page" rounded>
        <Text>The train leaves at nine. Deniz has a small suitcase, a map and a warm hat. Tofy has only one thing: a big smile.</Text>
      </Surface>
    ),
  },
};
/** Dört oran yan yana. Yazı en basık kutuya da sığar: büyük olsa kutuyu uzatır, oranı bozardı. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="sm">
      {imageRatios.map((ratio, index) => (
        <AspectRatio key={ratio} ratio={ratio}>
          <Surface tone={(['calm', 'notice', 'success', 'play'] as const)[index]!} emblem="bottom-right" padding="md" rounded>
            <Text strong>{ratio}</Text>
          </Surface>
        </AspectRatio>
      ))}
    </Grid>
  ),
};
