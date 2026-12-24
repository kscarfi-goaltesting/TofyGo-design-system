import { learningImageSizes } from '@tofygo/core';
import { Grid, LearningImage, Stack } from '@tofygo/ui';
import { lakeVan, pictures } from '../../media/index.ts';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'learning-image',
  title: 'Bileşenler/Soru/LearningImage',
  component: LearningImage,
  args: { source: pictures.greenhouse, alt: 'A glass house full of plants', caption: 'The sun warms the air inside.' },
} satisfies Meta<typeof LearningImage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Soruda cümle verilmez: cevap yazıdan okunmaz. */
export const InQuestion: Story = { args: { source: pictures.station, alt: 'People wait next to a long train', caption: undefined } };
/** TofyGo'nun kelime çizimi beyaz kartın ortasında durur. */
export const Word: Story = { args: { source: undefined, word: 'umbrella', alt: 'Something for rainy days', caption: undefined, size: 'md' } };
export const Scene: Story = { args: { source: undefined, scene: 'istanbul', alt: 'A city by the sea with an old tower', caption: 'The ferry goes from one side to the other.' } };
/** Görsel gelmezse yerinde anlatımı yazar, sayfa kaymaz. */
export const Empty: Story = { args: { source: '', caption: 'The ants keep food in the lower rooms.', alt: 'Rooms and tunnels under the ground' } };

/** Boylar ve üç kaynak: uygulamanın görseli, kelime ve sahne. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      <LearningImage source={lakeVan[0]} alt="A river runs past a tall mountain" caption="Long ago, a river ran through this valley." />
      <Grid itemWidth="md">
        {learningImageSizes.map((size) => (
          <LearningImage key={size} size={size} source={pictures.antNest} alt="Rooms and tunnels under the ground" caption="Ants live in rooms under the ground." />
        ))}
        <LearningImage size="md" word="suitcase" alt="Something you pack for a trip" caption="We take it on every trip." />
        <LearningImage size="md" scene="london" alt="A rainy street with tall houses" caption="It rains a lot here." />
      </Grid>
    </Stack>
  ),
};
