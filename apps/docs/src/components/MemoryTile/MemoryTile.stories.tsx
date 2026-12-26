import { useState } from 'react';
import { dealMemoryCards, Grid, MemoryTile, Stack, useMemoryGame, type MemoryCard, type WordName } from '@ds/ui';
import { words } from '../../media/index.ts';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'memory-tile',
  title: 'Bileşenler/Oyun/MemoryTile',
  component: MemoryTile,
  args: { text: 'umbrella', word: 'umbrella', position: 'Card 3 of 8', status: 'hidden', onPress: () => {} },
  parameters: { center: true },
} satisfies Meta<typeof MemoryTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Turn(args) {
    const [status, setStatus] = useState(args.status);
    return <MemoryTile {...args} status={status} onPress={() => setStatus('flipped')} />;
  },
};
export const Flipped: Story = { args: { status: 'flipped' } };
export const FlippedWord: Story = { args: { status: 'flipped', word: undefined } };
export const Matched: Story = { args: { status: 'matched' } };
export const Large: Story = { args: { size: 'lg', status: 'matched' } };
export const OwnPicture: Story = { args: { text: 'hat', word: undefined, source: words.hat, status: 'flipped' } };

const pairs: readonly WordName[] = ['key', 'bread', 'camera', 'boots'];
/** Sırası belli bir dağıtım: her hikâye açılışında aynı oyun gelir. */
const steps = [0.1, 0.7, 0.3, 0.9, 0.5, 0.2, 0.8];
let step = 0;
const cards = dealMemoryCards(pairs, () => steps[step++ % steps.length]!);

/** Bir kart çizim, eşi kelimedir. */
export const Game: Story = {
  render: function Memory() {
    const game = useMemoryGame({ cards });
    return (
      <Grid itemWidth="xs" maxColumns={4} gap="sm">
        {cards.map((card: MemoryCard, index) => (
          <MemoryTile
            key={card.id}
            text={card.pairId}
            word={card.id.endsWith('-a') ? (card.pairId as WordName) : undefined}
            position={{ value: index + 1, total: cards.length }}
            status={game.status(card)}
            onPress={() => game.flip(card.id)}
          />
        ))}
      </Grid>
    );
  },
};

/** Bütün boylar ve durumlar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      {(['md', 'lg'] as const).map((size) => (
        <Grid key={size} itemWidth="xs" maxColumns={size === 'md' ? 6 : 5} gap="sm">
          <MemoryTile size={size} text="key" position={{ value: 1, total: 4 }} status="hidden" onPress={() => {}} />
          <MemoryTile size={size} text="key" word="key" position={{ value: 2, total: 4 }} status="flipped" onPress={() => {}} />
          <MemoryTile size={size} text="camera" word="camera" position={{ value: 3, total: 4 }} status="matched" onPress={() => {}} />
          <MemoryTile size={size} text="camera" position={{ value: 4, total: 4 }} status="matched" onPress={() => {}} />
        </Grid>
      ))}
    </Stack>
  ),
};
