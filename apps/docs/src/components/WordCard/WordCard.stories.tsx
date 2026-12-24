import { useState } from 'react';
import { wordCardStatuses } from '@tofygo/core';
import { Grid, Stack, TofyProvider, WordCard } from '@tofygo/ui';
import { words } from '../../media/index.ts';
import { pretendAudio } from '../../media/pretend-audio.ts';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'word-card',
  title: 'Bileşenler/Oyun/WordCard',
  component: WordCard,
  args: { text: 'umbrella', word: 'umbrella' },
  decorators: [(Story) => <TofyProvider createAudio={pretendAudio}>{Story()}</TofyProvider>],
  parameters: { center: true },
} satisfies Meta<typeof WordCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Large: Story = { args: { size: 'lg' } };
/** Kelime çalarken çizim kalkar, ses bitince yerine basar. */
export const WithAudio: Story = { args: { size: 'lg', audio: 'umbrella.mp3' } };
export const Pressable: Story = { args: { onPress: () => {} } };
export const Selected: Story = { args: { onPress: () => {}, status: 'selected' } };
export const Correct: Story = { args: { onPress: () => {}, status: 'correct' } };
export const NotYet: Story = { args: { onPress: () => {}, status: 'not-yet' } };
/** Uygulamanın kendi görseli. */
export const OwnPicture: Story = { args: { text: 'hat', word: undefined, source: words.hat } };
/** Çizimi olmayan kelime ortada durur. */
export const TextOnly: Story = { args: { text: 'because', word: undefined, onPress: () => {} } };
export const LongText: Story = { args: { text: 'a very small yellow umbrella', onPress: () => {}, status: 'not-yet' } };
/** Dokununca seçilen kartlar. */
export const PickOne: Story = {
  render: function Pick() {
    const [picked, setPicked] = useState<string | null>(null);
    return (
      <Grid itemWidth="xs" maxColumns={2} gap="sm">
        {(['key', 'bread', 'camera', 'boots'] as const).map((word) => (
          <WordCard key={word} text={word} word={word} status={picked === word ? 'selected' : 'idle'} onPress={() => setPicked(word)} />
        ))}
      </Grid>
    );
  },
};

/** Bütün boylar ve durumlar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Grid itemWidth="xs" maxColumns={2} gap="md">
        {wordCardStatuses.map((status, index) => (
          <WordCard key={status} text={(['key', 'bread', 'camera', 'boots'] as const)[index]!} word={(['key', 'bread', 'camera', 'boots'] as const)[index]!} status={status} onPress={() => {}} />
        ))}
        <WordCard text="apple" word="apple" />
        <WordCard text="tea" word="tea" audio="tea.mp3" onPress={() => {}} />
      </Grid>
      <WordCard size="lg" text="ice cream" word="ice-cream" audio="ice-cream.mp3" />
    </Stack>
  ),
};
