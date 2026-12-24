import type { MatchPairItem } from '@tofygo/core';
import { MatchPair, type WordName } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const pictures = (words: readonly WordName[]): MatchPairItem[] => words.map((word) => ({ id: `${word}-picture`, pairId: word, text: word, word }));
const names = (words: readonly string[]): MatchPairItem[] => words.map((word) => ({ id: `${word}-word`, pairId: word, text: word }));

const meta = {
  id: 'match-pair',
  title: 'Bileşenler/Oyun/MatchPair',
  component: MatchPair,
  args: { label: 'Match the words', left: pictures(['key', 'bread', 'camera', 'boots']), right: names(['bread', 'key', 'boots', 'camera']) },
} satisfies Meta<typeof MatchPair>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ThreePairs: Story = { args: { left: pictures(['hat', 'tea', 'umbrella']), right: names(['umbrella', 'hat', 'tea']) } };
/** Kelime ile anlamı: iki yan da yazı. */
export const Meanings: Story = {
  args: {
    label: 'Match the words',
    left: names(['umbrella', 'suitcase', 'key']),
    right: [
      { id: 'key-use', pairId: 'key', text: 'It opens a door.' },
      { id: 'umbrella-use', pairId: 'umbrella', text: 'It keeps you dry in the rain.' },
      { id: 'suitcase-use', pairId: 'suitcase', text: 'You carry clothes in it.' },
    ],
  },
};
export const Overview: Story = { args: { left: pictures(['key', 'bread', 'camera', 'boots']) } };
