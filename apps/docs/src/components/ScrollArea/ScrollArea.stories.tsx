import { useState } from 'react';
import { Card, Heading, List, ListItem, ScrollArea, Stack, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const words = ['apple', 'backpack', 'bicycle', 'bottle', 'bread', 'bridge', 'camera', 'clock', 'flower', 'key', 'map', 'orange', 'suitcase', 'ticket', 'umbrella'];
/** Satır ile aralığı, alttaki satır yarıda kesilecek boydadır: devamı olduğu görünür. */
const list = (
  <Stack gap="xs">
    {words.map((word) => (
      <Text key={word}>{word}</Text>
    ))}
  </Stack>
);

const trains = [
  ['07:00', 'Istanbul'],
  ['09:00', 'London'],
  ['12:00', 'New York'],
  ['15:00', 'Tokyo'],
  ['17:00', 'Cairo'],
  ['19:00', 'Lisbon'],
  ['21:00', 'Rio'],
  ['23:00', 'Seoul'],
] as const;
/** Telefona sığmayan geniş bir çizelge. Seçenekler böyle dizilmez, çocuk görmediğini aramaz. */
const timetable = (
  <Stack direction="horizontal" gap="lg">
    {trains.map(([time, city]) => (
      <Stack key={city} gap="none">
        <Text size="helper" tone="soft">
          {time}
        </Text>
        <Text strong>{city}</Text>
      </Stack>
    ))}
  </Stack>
);

const students = ['Deniz', 'Ece', 'Can', 'Elif', 'Kerem', 'Mina', 'Arda', 'Zeynep', 'Emir', 'Defne'];
function Students() {
  const [picked, setPicked] = useState('Ece');
  return (
    <List>
      {students.map((name) => (
        <ListItem key={name} size="md" title={name} selected={name === picked} onPress={() => setPicked(name)} />
      ))}
    </List>
  );
}

const meta = {
  id: 'scroll-area',
  title: 'Bileşenler/Yazı ve düzen/ScrollArea',
  component: ScrollArea,
  args: { label: 'Words', maxHeight: 'sm', children: list },
} satisfies Meta<typeof ScrollArea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Horizontal: Story = { args: { label: 'Trains', orientation: 'horizontal', children: timetable } };
/** Basılan satırlar: seçili zemin ve odak halkası alanın kenarında kesilmez. */
export const Rows: Story = {
  parameters: { audience: 'adult' },
  args: { label: 'Class 4B', children: <Students /> },
  render: (args) => (
    <Card>
      <ScrollArea {...args} />
    </Card>
  ),
};
/** Sığan içerik kaymaz: çizgi ve Tab durağı yoktur. */
export const ShortContent: Story = { args: { children: <Text>Only one word here.</Text> } };

/** İki yön, kartın içinde. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      <Card>
        <Stack gap="sm">
          <Heading level={3}>Words</Heading>
          <ScrollArea label="Words" maxHeight="sm">
            {list}
          </ScrollArea>
        </Stack>
      </Card>
      <Card>
        <Stack gap="sm">
          <Heading level={3}>Trains</Heading>
          <ScrollArea label="Trains" orientation="horizontal">
            {timetable}
          </ScrollArea>
        </Stack>
      </Card>
    </Stack>
  ),
};
