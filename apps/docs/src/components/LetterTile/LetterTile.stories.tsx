import { letterTileSizes, letterTileStatuses } from '@tofygo/core';
import { LetterTile, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'letter-tile',
  title: 'Bileşenler/Oyun/LetterTile',
  component: LetterTile,
  args: { letter: 'b', onPress: () => {} },
  parameters: { center: true },
} satisfies Meta<typeof LetterTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Large: Story = { args: { size: 'xl' } };
/** Harf kelimeye gitti: tepside yuvası kalır. */
export const Placed: Story = { args: { status: 'placed' } };
export const Correct: Story = { args: { status: 'correct' } };
export const NotYet: Story = { args: { status: 'not-yet' } };
export const Disabled: Story = { args: { status: 'disabled' } };
/** Basılmayan harf yalnızca gösterilir. */
export const Shown: Story = { args: { onPress: undefined } };

/** Karışan harfler: Atkinson hepsini ayırır. */
export const LookAlikes: Story = {
  render: () => (
    <Stack direction="horizontal" gap="xs" wrap>
      {['I', 'l', '1', 'O', '0', 'b', 'd', 'p', 'q'].map((letter) => (
        <LetterTile key={letter} letter={letter} onPress={() => {}} />
      ))}
    </Stack>
  ),
};

/** İşaret taşın köşesinden dışarı taşar: yükselen, kuyruklu ve geniş harflere değmez. */
export const Marks: Story = {
  render: () => (
    <Stack gap="md">
      {letterTileSizes.map((size) => (
        <Stack key={size} direction="horizontal" gap="xs" wrap>
          {['p', 'q', 'l', 'm', 'd', 'b'].map((letter, index) => (
            <LetterTile key={letter} size={size} letter={letter} status={index % 2 === 0 ? 'correct' : 'not-yet'} />
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};

export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      {letterTileSizes.map((size) => (
        <Stack key={size} direction="horizontal" gap="xs" wrap>
          {letterTileStatuses.map((status, index) => (
            <LetterTile key={status} size={size} status={status} letter={'apple'[index]!} onPress={() => {}} />
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};
