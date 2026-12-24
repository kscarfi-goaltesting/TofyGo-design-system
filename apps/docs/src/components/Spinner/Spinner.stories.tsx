import { spinnerSizes } from '@tofygo/core';
import { Spinner, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'spinner',
  title: 'Bileşenler/Veri ve içerik/Spinner',
  component: Spinner,
  args: { delayed: false },
  parameters: { center: true },
} satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Large: Story = { args: { size: 'lg' } };
/** İlk saniye boştur; kısa bekleme ekranda göz kırpmaz. */
export const Delayed: Story = { args: { delayed: true } };

export const Overview: Story = {
  render: () => (
    <Stack direction="horizontal" gap="md">
      {spinnerSizes.map((size) => (
        <Spinner key={size} size={size} delayed={false} />
      ))}
    </Stack>
  ),
};
