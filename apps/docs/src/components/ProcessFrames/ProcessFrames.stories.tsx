import { useState } from 'react';
import { processFramesSizes, type ProcessFrame } from '@tofygo/core';
import { Button, ProcessFrames, QuestionHeader, Stack } from '@tofygo/ui';
import { lakeVan } from '../../media/index.ts';
import type { Meta, StoryObj } from '../../story.ts';

const lake: ProcessFrame[] = [
  { id: 'river', source: lakeVan[0], alt: 'A river runs past a tall mountain', caption: 'A river ran through the valley.' },
  { id: 'volcano', source: lakeVan[1], alt: 'Hot red rock comes down the mountain', caption: 'Then the volcano woke up.' },
  { id: 'wall', source: lakeVan[2], alt: 'Dark rock stops the river', caption: 'The rock stopped the water.' },
  { id: 'lake', source: lakeVan[3], alt: 'Blue water fills the whole valley', caption: 'The valley became a lake.' },
];
const mixed = [lake[2]!, lake[0]!, lake[3]!, lake[1]!];
const answer = lake.map((frame) => frame.id);

const meta = {
  id: 'process-frames',
  title: 'Bileşenler/Soru/ProcessFrames',
  component: ProcessFrames,
  args: { label: 'How Lake Van was made', frames: lake },
} satisfies Meta<typeof ProcessFrames>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Okunan süreç: numara görünür. */
export const Default: Story = {};
export const Large: Story = { args: { size: 'lg' } };
/** Sıralama sorusu: numara yoktur, kareler butonla ya da sürükleyerek taşınır. */
export const Ordering: Story = { args: { frames: mixed, answer } };
/** Denetlenmiş sıra: yerini bulan kare kalır, öbürleri taşınır. */
export const Checked: Story = { args: { frames: [lake[0]!, lake[2]!, lake[1]!, lake[3]!], answer, checked: true } };
/** Yazısız kareler. */
export const PicturesOnly: Story = { args: { frames: mixed.map(({ caption: _caption, ...frame }) => frame), answer } };

function Question() {
  const [checked, setChecked] = useState(false);
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader position="Question 4 of 10">Put the pictures in order.</QuestionHeader>
      <ProcessFrames label="How Lake Van was made" frames={mixed} answer={answer} checked={checked} onOrder={() => setChecked(false)} />
      <Button onPress={() => setChecked(true)}>Check</Button>
    </Stack>
  );
}
/** Bütün akış: taşı, denetle, kalanları yeniden taşı. */
export const Playable: Story = { render: () => <Question /> };

/** İki kullanım ve iki boy. */
export const Overview: Story = {
  render: () => (
    <Stack gap="xl" align="stretch">
      {processFramesSizes.map((size) => (
        <ProcessFrames key={size} size={size} label={`How Lake Van was made, ${size}`} frames={lake} />
      ))}
      <ProcessFrames label="Put the pictures in order" frames={[lake[0]!, lake[2]!, lake[1]!, lake[3]!]} answer={answer} checked />
      <ProcessFrames label="Six words in order" frames={(['backpack', 'bus', 'ticket', 'map', 'camera', 'ice-cream'] as const).map((word) => ({ id: word, word, alt: word.replace('-', ' ') }))} />
    </Stack>
  ),
};
