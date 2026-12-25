import { spaceNames } from '@ds/core';
import { Card, Chip, Stack, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const Box = ({ children }: { children: string }) => (
  <Card size="md">
    <Text strong>{children}</Text>
  </Card>
);
const meta = {
  id: 'stack',
  title: 'Bileşenler/Yazı ve düzen/Stack',
  component: Stack,
  args: { children: ['Reading', 'Listening', 'Speaking'].map((name) => <Box key={name}>{name}</Box>) },
} satisfies Meta<typeof Stack>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {};
/** Parçalar yazıları kadar yer tutar, sığmayan alt satıra iner. */
export const Horizontal: Story = {
  args: { direction: 'horizontal', gap: 'xs', wrap: true, children: ['Reading', 'Listening', 'Speaking', 'Writing'].map((name) => <Chip key={name}>{name}</Chip>) },
};
/** Kap 600 px olunca yan yana geçer. */
export const HorizontalFrom: Story = { args: { horizontalFrom: 'md' } };

export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      {spaceNames.map((gap) => (
        <Stack key={gap} gap="xs">
          <Text size="helper" tone="soft">
            gap: {gap}
          </Text>
          <Stack direction="horizontal" gap={gap}>
            <Box>A</Box>
            <Box>B</Box>
            <Box>C</Box>
          </Stack>
        </Stack>
      ))}
      <Stack gap="xs">
        <Text size="helper" tone="soft">
          horizontalFrom: md
        </Text>
        <Stack horizontalFrom="md" gap="sm">
          <Box>Reading</Box>
          <Box>Listening</Box>
          <Box>Speaking</Box>
        </Stack>
      </Stack>
    </Stack>
  ),
};
