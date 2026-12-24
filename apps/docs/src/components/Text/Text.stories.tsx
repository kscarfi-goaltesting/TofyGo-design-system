import { textSizes } from '@tofygo/core';
import { Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'text',
  title: 'Bileşenler/Yazı ve düzen/Text',
  component: Text,
  args: { children: 'Tofy is waiting at the station.' },
} satisfies Meta<typeof Text>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Body: Story = {};
export const Word: Story = { args: { size: 'word', children: 'bicycle', lang: 'en' } };
export const Question: Story = { args: { size: 'question', children: 'Which one is a cat?' } };
export const Label: Story = { args: { size: 'label', children: 'Your city' } };
export const Helper: Story = { args: { size: 'helper', tone: 'soft', children: 'You can change it later.' } };
export const Clamped: Story = { args: { maxLines: 2, children: 'Tofy packs a map, a blue scarf, two apples and a small bell. Then he closes the suitcase and walks slowly to the station.' } };

export const Overview: Story = {
  render: () => (
    <Stack gap="sm">
      {textSizes.map((size) => (
        <Text key={size} size={size}>
          {size}: Tofy is waiting.
        </Text>
      ))}
      <Text strong>body, strong: Tofy is waiting.</Text>
      <Text size="helper" strong>
        helper, strong: Tofy is waiting.
      </Text>
      <Text tone="soft">body, soft: Tofy is waiting.</Text>
      <Text align="center">center: Tofy is waiting.</Text>
      <Text>
        Tofy packs a map, a blue scarf, two apples and a small bell. Then he closes the suitcase and walks slowly to the station. The train comes at five.
      </Text>
    </Stack>
  ),
};
