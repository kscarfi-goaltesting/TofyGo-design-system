import { headingSizes } from '@tofygo/core';
import { Card, Heading, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'heading',
  title: 'Bileşenler/Yazı ve düzen/Heading',
  component: Heading,
  args: { children: 'Where to today?', level: 1 },
} satisfies Meta<typeof Heading>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Display: Story = {};
export const Title: Story = { args: { level: 2, children: 'My passport' } };
export const CardTitle: Story = { args: { level: 3, children: 'Istanbul' } };
export const Centered: Story = { args: { align: 'center' } };

/** Aynı başlık dar kapta küçük, geniş kapta büyüktür. */
export const InsideCard: Story = {
  render: () => (
    <Stack gap="md">
      <Heading level={1}>Where to today?</Heading>
      <Card>
        <Heading level={2} size="display">
          Where to today?
        </Heading>
      </Card>
    </Stack>
  ),
};

export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      {headingSizes.map((size, index) => (
        <Heading key={size} level={(index + 1) as 1 | 2 | 3} size={size}>
          Where to today? {size}
        </Heading>
      ))}
      <Heading level={2} lang="tr">
        İstanbul’da ilk durak: Galata Köprüsü ve çay bahçesi
      </Heading>
    </Stack>
  ),
};
