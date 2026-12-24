import { FlashcardsIcon, HiddenObjectsIcon, MatchTheWordsIcon, MemoryGameIcon, SpellSprintIcon } from '@tofygo/icons';
import { GameCard, Grid, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'game-card',
  title: 'Bileşenler/Oyun/GameCard',
  component: GameCard,
  args: { title: 'Flashcards', description: 'Turn a card. Say the word.', icon: FlashcardsIcon, onPress: () => {} },
  parameters: { center: true },
} satisfies Meta<typeof GameCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Large: Story = { args: { size: 'lg', word: 'umbrella' } };
export const WithDrawing: Story = { args: { title: 'Hidden Objects', description: 'Look for hidden things.', word: 'hat', color: 3 } };
export const Done: Story = { args: { done: true, color: 2 } };
/** Sırası gelmemiş oyun basılmaz; ne zaman geleceği yazar. */
export const Later: Story = { args: { title: 'Spell Sprint', description: 'Opens on Friday.', icon: SpellSprintIcon, onPress: undefined } };
export const LongText: Story = { args: { title: 'Match the Words with the Right Pictures', description: 'Touch a picture, then touch its word.', done: true } };

/** Dört renk sırayla döner ve bir anlam taşımaz. */
export const Overview: Story = {
  parameters: { audit: { ignore: ['word'], previewOnly: true, why: 'Telefon satırları ölçüp adı küçültür (`onTextLayout`), tarayıcı önizlemesi bunu bilmez.' } },
  render: () => (
    <Stack gap="md">
      <GameCard size="lg" title="Match the Words" description="Find each pair." word="camera" color={4} onPress={() => {}} />
      <Grid itemWidth="xs" maxColumns={4} gap="sm">
        <GameCard title="Flashcards" description="Turn a card." icon={FlashcardsIcon} color={1} done onPress={() => {}} />
        <GameCard title="Memory Game" description="Find two cards." icon={MemoryGameIcon} color={2} onPress={() => {}} />
        <GameCard title="Hidden Objects" description="Look for hidden things." icon={HiddenObjectsIcon} color={3} onPress={() => {}} />
        <GameCard title="Spell Sprint" description="Opens on Friday." icon={SpellSprintIcon} color={4} />
      </Grid>
      <GameCard size="lg" title="Spell Sprint" description="Build a word." word="key" color={2} done onPress={() => {}} />
      <GameCard size="lg" title="Match the Words" description="Opens tomorrow." icon={MatchTheWordsIcon} />
    </Stack>
  ),
};
