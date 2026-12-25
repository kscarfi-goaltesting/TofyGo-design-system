import { useState } from 'react';
import { progressBarSizes } from '@ds/core';
import { Button, ProgressBar, Stack } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'progress-bar',
  title: 'Bileşenler/Veri ve içerik/ProgressBar',
  component: ProgressBar,
  args: { label: 'Words this week', value: 6, max: 10 },
} satisfies Meta<typeof ProgressBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Süresi bilinmeyen iş. */
export const Unknown: Story = { args: { label: 'Saving your drawing', value: null } };
/** Dolunca yanında işaret belirir. */
export const Filling: Story = {
  render: function Fills(args) {
    const [value, setValue] = useState(8);
    return (
      <Stack gap="sm" align="stretch">
        <ProgressBar {...args} value={value} />
        <Button size="md" onPress={() => setValue(value === 10 ? 0 : value + 1)}>
          {value === 10 ? 'Start again' : 'Learn a word'}
        </Button>
      </Stack>
    );
  },
};
/** İş yarıda durdu: çubuk geldiği yerde kalır, cümle ne yapılacağını söyler. */
export const Danger: Story = {
  args: { label: 'Uploading class list', value: 6, max: 10, valueLabel: '60%', status: 'danger', message: 'The upload stopped. Check the connection and try again.' },
  parameters: { audience: 'adult' },
};
/** Üç kalınlık, dolmuş çubuk, süresi bilinmeyen iş, gizli ad, duran iş. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      {progressBarSizes.map((size, index) => (
        <ProgressBar key={size} size={size} label="Words this week" value={[2, 5, 8][index]!} max={10} />
      ))}
      <ProgressBar label="Cities on this train" value={4} max={4} />
      <ProgressBar label="Saving your drawing" value={null} />
      <ProgressBar label="Pages" hideLabel value={3} max={12} />
      <AdultOnly>
        <ProgressBar label="Uploading class list" value={6} max={10} valueLabel="60%" status="danger" message="The upload stopped. Try again." />
      </AdultOnly>
    </Stack>
  ),
};
