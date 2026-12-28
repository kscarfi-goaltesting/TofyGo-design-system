import { useState } from 'react';
import { LightbulbIcon } from '@ds/icons';
import { Button, IconButton, LessonProgress, Stack } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'lesson-progress',
  title: 'Bileşenler/Soru/LessonProgress',
  component: LessonProgress,
  args: { value: 6, total: 10 },
} satisfies Meta<typeof LessonProgress>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Soru ekranının üst satırı: çarpı içeriğin sol kenarındadır. */
export const WithClose: Story = { args: { onClose: () => {} } };
/** Yanında başka bir parça varken kalan yeri alır: çubuk kısalır, izleri onunla küçülür, sayı bütün kalır. */
export const Beside: Story = {
  args: { onClose: () => {} },
  render: (args) => (
    <Stack direction="horizontal">
      <LessonProgress {...args} />
      <IconButton icon={LightbulbIcon} label="Show a hint" />
    </Stack>
  ),
};
export const Moving: Story = {
  render: function Render(args) {
    const [value, setValue] = useState(3);
    return (
      <Stack gap="md">
        <LessonProgress {...args} value={value} />
        <Button onPress={() => setValue(value + 1)}>Next</Button>
      </Stack>
    );
  },
};

export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      {[0, 1, 4, 9, 10].map((value) => (
        <LessonProgress key={value} value={value} total={10} />
      ))}
      <LessonProgress value={2} total={5} />
      <LessonProgress value={12} total={20} />
    </Stack>
  ),
};
