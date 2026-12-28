import { useState } from 'react';
import { wordCardStatuses } from '@ds/core';
import { AppProvider, Button, Grid, Stack, useAudio, useSpokenPart, WordCard } from '@ds/ui';
import { silentAudio } from '../../media/demo-sound.ts';
import { words } from '../../media/index.ts';
import { pretendAudio } from '../../media/pretend-audio.ts';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'word-card',
  title: 'Bileşenler/Oyun/WordCard',
  component: WordCard,
  args: { text: 'umbrella', word: 'umbrella' },
  decorators: [(Story) => <AppProvider createAudio={pretendAudio}>{Story()}</AppProvider>],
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
/** Kelime parçalarına ayrıldı, ikincisi duyuluyor. */
export const Parts: Story = { args: { size: 'lg', parts: ['um', 'brel', 'la'], spokenPart: 1 } };

const slow = /* @__PURE__ */ silentAudio(1.4);
const syllables = ['bi', 'cy', 'cle'];
function SlowWord() {
  const sample = useAudio('bicycle.mp3');
  const [isSplit, setSplit] = useState(false);
  const parts = isSplit ? syllables : undefined;
  const spokenPart = useSpokenPart(sample, parts);
  const say = () => {
    setSplit(true);
    sample.replay('slow');
  };
  return (
    <Stack align="center">
      <WordCard size="lg" text="bicycle" word="bicycle" parts={parts} spokenPart={spokenPart} />
      <Stack direction="horizontal" justify="center" wrap>
        <Button onPress={say}>Say it slowly</Button>
        <Button variant="secondary" onPress={() => setSplit(false)}>
          Put it together
        </Button>
      </Stack>
    </Stack>
  );
}
/** Yavaş ses hangi parçadaysa o parça sarıdır. Buradaki ses sessizdir, yalnızca süresi ilerler. */
export const Slowly: Story = {
  render: () => (
    <AppProvider createAudio={slow}>
      <SlowWord />
    </AppProvider>
  ),
};
/** Dokununca seçilen kartlar. */
export const PickOne: Story = {
  render: function Pick() {
    const [picked, setPicked] = useState<string | null>(null);
    return (
      <Grid itemWidth="xs" maxColumns={4} gap="sm">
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
      <Grid itemWidth="xs" maxColumns={6}>
        {wordCardStatuses.map((status, index) => (
          <WordCard key={status} text={(['key', 'bread', 'camera', 'boots'] as const)[index]!} word={(['key', 'bread', 'camera', 'boots'] as const)[index]!} status={status} onPress={() => {}} />
        ))}
        <WordCard text="apple" word="apple" />
        <WordCard text="tea" word="tea" audio="tea.mp3" onPress={() => {}} />
      </Grid>
      <Grid itemWidth="md" maxColumns={2}>
        <WordCard size="lg" text="ice cream" word="ice-cream" audio="ice-cream.mp3" />
        <WordCard size="lg" text="bicycle" word="bicycle" parts={syllables} spokenPart={2} />
      </Grid>
    </Stack>
  ),
};
