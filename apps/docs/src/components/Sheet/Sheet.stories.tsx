import { useState } from 'react';
import { sheetSizes } from '@tofygo/core';
import { ListIcon } from '@tofygo/icons';
import { Button, List, ListItem, OverlayPreview, Sheet, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const words = [
  ['suitcase', 'You put your clothes in it.'],
  ['ticket', 'You show it on the train.'],
  ['map', 'It shows the streets.'],
  ['bridge', 'It goes over the water.'],
  ['station', 'Trains stop here.'],
  ['window', 'You look out of it.'],
  ['bread', 'You eat it in the morning.'],
  ['clock', 'It tells the time.'],
];
const list = (count: number) => (
  <List label="Words" divided>
    {words.slice(0, count).map(([word, meaning]) => (
      <ListItem key={word} title={word!} description={meaning} />
    ))}
  </List>
);

const meta = {
  id: 'sheet',
  title: 'Bileşenler/Açılır katman/Sheet',
  component: Sheet,
  args: { open: false, onOpenChange: () => {}, title: 'New words', children: list(8) },
  parameters: { center: true },
} satisfies Meta<typeof Sheet>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Aç, sonra başlığından tutup aşağı çek. */
export const Default: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(args.open);
    return (
      <>
        <Button variant="secondary" icon={ListIcon} onPress={() => setOpen(true)}>
          New words
        </Button>
        <Sheet {...args} open={open} onOpenChange={setOpen} />
      </>
    );
  },
};
/** Açık hâli: içerik uzunsa panelin içinde kayar. */
export const Open: Story = { args: { open: true, size: 'md', actions: <Button>Start</Button> } };

/** Boylar en büyük yüksekliği belirler. Kısa içerikte panel de kısadır. */
export const Overview: Story = {
  render: () => (
    <OverlayPreview>
      <Stack gap="lg">
        {sheetSizes.map((size, index) => (
          <Sheet
            key={size}
            open
            onOpenChange={() => {}}
            size={size}
            title={index === 0 ? 'Pick a voice' : 'New words'}
            description={index === 1 ? 'From your trip to Istanbul.' : undefined}
            actions={index === 2 ? <Button>Start</Button> : undefined}
          >
            {index === 0 ? <Text>Both voices speak slowly.</Text> : list(index + 1)}
          </Sheet>
        ))}
      </Stack>
    </OverlayPreview>
  ),
};
