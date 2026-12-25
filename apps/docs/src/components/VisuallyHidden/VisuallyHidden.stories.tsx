import { useState } from 'react';
import { StarIcon } from '@ds/icons';
import { Button, Icon, Stack, Text, VisuallyHidden } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'visually-hidden',
  title: 'Bileşenler/Yazı ve düzen/VisuallyHidden',
  component: VisuallyHidden,
  args: { children: '3 stars' },
} satisfies Meta<typeof VisuallyHidden>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Ekranda üç yıldız görünür, ekran okuyucu "3 stars" der. */
export const Default: Story = {
  render: (args) => (
    <Stack direction="horizontal" gap="xs">
      <Icon icon={StarIcon} tone="primary" />
      <Icon icon={StarIcon} tone="primary" />
      <Icon icon={StarIcon} tone="primary" />
      <VisuallyHidden {...args} />
    </Stack>
  ),
};
/** `live`: yazı değişince ekran okuyucu söyler. */
export const Live: Story = {
  render: function Finds() {
    const [found, setFound] = useState(0);
    return (
      <Stack gap="sm" align="start">
        <Button size="md" disabled={found === 5} onPress={() => setFound(found + 1)}>
          Find a word
        </Button>
        <Stack direction="horizontal" gap="xs">
          {Array.from({ length: found }, (_, index) => (
            <Icon key={index} icon={StarIcon} tone="primary" />
          ))}
        </Stack>
        <VisuallyHidden live="polite">{found === 0 ? '' : found === 1 ? '1 word found' : `${found} words found`}</VisuallyHidden>
      </Stack>
    );
  },
};
/** Görünmez yazı yer kaplamaz, komşusunu itmez. */
export const Overview: Story = {
  render: () => (
    <Stack gap="sm">
      <Stack direction="horizontal" gap="xs">
        <Icon icon={StarIcon} tone="primary" />
        <Icon icon={StarIcon} tone="primary" />
        <VisuallyHidden>2 stars</VisuallyHidden>
        <Text>Today</Text>
      </Stack>
      <Text tone="soft">The hidden words take no space.</Text>
    </Stack>
  ),
};
