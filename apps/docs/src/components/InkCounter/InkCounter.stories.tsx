import { useState } from 'react';
import { inkCounterSizes } from '@tofygo/core';
import { Button, Card, InkCounter, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'ink-counter',
  title: 'Bileşenler/Yolculuk/InkCounter',
  component: InkCounter,
  args: { value: 24, size: 'lg' },
  parameters: { center: true },
} satisfies Meta<typeof InkCounter>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Damla düşer, sayı yukarı kayar. */
export const Growing: Story = { render: () => <GrowingDemo /> };

function GrowingDemo() {
  const [drops, setDrops] = useState(8);
  return (
    <Card>
      <Stack gap="lg" align="center">
        <InkCounter value={drops} size="lg" />
        <Button onPress={() => setDrops(drops + 3)}>Finish a task</Button>
      </Stack>
    </Card>
  );
}

/** Üç boy, bir ve çok haneli sayılar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      {inkCounterSizes.map((size) => (
        <Stack key={size} direction="horizontal" gap="lg" align="center" wrap>
          <InkCounter size={size} value={0} />
          <InkCounter size={size} value={24} />
          <InkCounter size={size} value={1240} />
        </Stack>
      ))}
    </Stack>
  ),
};
