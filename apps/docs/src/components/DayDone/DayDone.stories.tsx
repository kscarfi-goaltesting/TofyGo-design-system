import { DayDone, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'day-done',
  title: 'Bileşenler/Durum/DayDone',
  component: DayDone,
  args: { onClose: () => {} },
  parameters: { bleed: true },
} satisfies Meta<typeof DayDone>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Yirmi dakikadan sonra gelen mola önerisi. Süreyi ebeveyn değiştirir. */
export const Break: Story = { args: { reason: 'break', description: 'Your steps stay on the map.', actionLabel: 'See you, Tofy' } };

/** Günün sonu ve mola. */
export const Overview: Story = {
  parameters: { bleed: false },
  render: () => (
    <Stack gap="md" align="stretch">
      <DayDone onClose={() => {}} description="Istanbul is in your passport." />
      <DayDone reason="break" onClose={() => {}} />
    </Stack>
  ),
};
