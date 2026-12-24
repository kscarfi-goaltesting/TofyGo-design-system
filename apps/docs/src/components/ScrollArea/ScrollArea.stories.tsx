import { Card, Chip, Heading, ScrollArea, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const words = ['apple', 'backpack', 'bicycle', 'bottle', 'bread', 'bridge', 'camera', 'clock', 'flower', 'key', 'map', 'orange', 'suitcase', 'ticket', 'umbrella'];
const list = (
  <Stack gap="sm">
    {words.map((word) => (
      <Text key={word}>{word}</Text>
    ))}
  </Stack>
);
const cities = (
  <Stack direction="horizontal" gap="xs">
    {['Istanbul', 'London', 'New York', 'Tokyo', 'Cairo', 'Lisbon', 'Rio', 'Seoul'].map((city) => (
      <Chip key={city}>{city}</Chip>
    ))}
  </Stack>
);

const meta = {
  id: 'scroll-area',
  title: 'Bileşenler/Yazı ve düzen/ScrollArea',
  component: ScrollArea,
  args: { label: 'Words', maxHeight: 'sm', children: list },
} satisfies Meta<typeof ScrollArea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Horizontal: Story = { args: { label: 'Cities', orientation: 'horizontal', children: cities } };
/** Sığan içerik kaymaz: çizgi ve Tab durağı yoktur. */
export const ShortContent: Story = { args: { children: <Text>Only one word here.</Text> } };

/** İki yön ve kartın içinde. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Card>
        <Stack gap="sm">
          <Heading level={3}>Words</Heading>
          <ScrollArea label="Words" maxHeight="sm">
            {list}
          </ScrollArea>
        </Stack>
      </Card>
      <ScrollArea label="Cities" orientation="horizontal">
        {cities}
      </ScrollArea>
    </Stack>
  ),
};
