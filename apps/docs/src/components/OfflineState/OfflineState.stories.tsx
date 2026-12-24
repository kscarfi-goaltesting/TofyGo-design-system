import { useState } from 'react';
import { Card, OfflineState, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'offline-state',
  title: 'Bileşenler/Durum/OfflineState',
  component: OfflineState,
  args: { size: 'full', description: 'Your stamps are still here.', onRetry: () => {} },
  parameters: { bleed: true },
} satisfies Meta<typeof OfflineState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Butona bas: buton bekler, yazısı değişir, ekran yerinden oynamaz. */
export const Trying: Story = {
  render: function Render(args) {
    const [retrying, setRetrying] = useState(false);
    const retry = () => {
      setRetrying(true);
      setTimeout(() => setRetrying(false), 2500);
    };
    return <OfflineState {...args} retrying={retrying} onRetry={retry} />;
  },
};
export const Retrying: Story = { args: { retrying: true } };
/** Kartın içinde ve yetişkin ekranında. */
export const InCard: Story = {
  args: { size: 'md', description: 'The last report is still here.' },
  parameters: { audience: 'adult', bleed: false },
  render: (args) => (
    <Card>
      <OfflineState {...args} />
    </Card>
  ),
};

/** İki boy, duran ve denenen hâl. */
export const Overview: Story = {
  parameters: { bleed: false },
  render: () => (
    <Stack gap="md" align="stretch">
      <OfflineState size="full" description="Your stamps are still here." onRetry={() => {}} />
      <Card>
        <OfflineState onRetry={() => {}} />
      </Card>
      <Card>
        <OfflineState retrying onRetry={() => {}} />
      </Card>
    </Stack>
  ),
};
