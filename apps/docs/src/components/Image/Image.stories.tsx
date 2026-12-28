import { imageRatios } from '@ds/core';
import { Card, Grid, Heading, Image, Stack, Text } from '@ds/ui';
import { pictures, scenes, words } from '../../media/index.ts';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'image',
  title: 'Bileşenler/Yazı ve düzen/Image',
  component: Image,
  args: { source: pictures.greenhouse, alt: 'Two children in a greenhouse' },
} satisfies Meta<typeof Image>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Saydam çizim kesilmez, kabın içine sığar. */
export const Contain: Story = { args: { source: words.umbrella, alt: 'An umbrella', ratio: '1:1', fit: 'contain' } };
/** Görsel gelmezse yerine ne olduğu yazılır. */
export const Missing: Story = { args: { source: '', alt: 'Two children in a greenhouse' } };
/** Yazının yanında duran görselin eni verilir: yazı kalan yeri alır, yer darsa görseller küçülür. */
export const Beside: Story = {
  parameters: { audience: 'adult' },
  render: () => (
    <Card size="md">
      <Stack gap="md" horizontalFrom="md">
        <Stack gap="xs" justify="center" grow>
          <Heading level={3}>Try this at home</Heading>
          <Text>Ask Deniz what is in the fridge.</Text>
        </Stack>
        <Stack direction="horizontal" gap="sm">
          <Image source={words.apple} alt="An apple" ratio="1:1" width="sm" fit="contain" />
          <Image source={words.orange} alt="An orange" ratio="1:1" width="sm" fit="contain" />
        </Stack>
      </Stack>
    </Card>
  ),
};
export const Wide: Story = { args: { source: scenes.istanbul, alt: 'Istanbul by the sea', ratio: '16:9', corner: 'card' } };

/** Oranlar, köşeler ve gelmeyen görsel. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Grid itemWidth="sm">
        {imageRatios.map((ratio) => (
          <Stack key={ratio} gap="xs">
            <Image source={pictures.museum} alt="A boy in a museum" ratio={ratio} />
            <Text size="helper" tone="soft">
              {ratio}
            </Text>
          </Stack>
        ))}
      </Grid>
      <Grid itemWidth="xs">
        <Image source={words.camera} alt="A camera" ratio="1:1" fit="contain" />
        <Image source={words.key} alt="A key" ratio="1:1" fit="contain" />
        <Image source="" alt="A bicycle" ratio="1:1" />
        <Image source="" alt="A clock on a station wall" ratio="1:1" />
      </Grid>
      <Grid itemWidth="lg">
        <Card size="md">
          <Stack gap="sm">
            <Image source={scenes.london} alt="London and its bridge" ratio="16:9" />
            <Heading level={3}>London</Heading>
          </Stack>
        </Card>
      </Grid>
    </Stack>
  ),
};
