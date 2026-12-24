import { useState } from 'react';
import { Button, Card, Stack, VisitedDays } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const today = '2026-12-24';
const week = ['2026-12-21', '2026-12-23'];

const meta = {
  id: 'visited-days',
  title: 'Bileşenler/Yolculuk/VisitedDays',
  component: VisitedDays,
  args: { days: [...week, today], today, total: 23, size: 'lg' },
  parameters: { center: true },
} satisfies Meta<typeof VisitedDays>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const DayOne: Story = { args: { days: [], total: 0 } };
/** Günün ilk görevi bitince bugünün izi basılır. */
export const Today: Story = { render: () => <TodayDemo /> };

function TodayDemo() {
  const [here, setHere] = useState(false);
  return (
    <Card>
      <Stack gap="lg" align="stretch">
        <VisitedDays size="lg" today={today} days={here ? [...week, today] : week} total={here ? 23 : 22} />
        <Button onPress={() => setHere(!here)}>{here ? 'Start again' : 'Finish a task'}</Button>
      </Stack>
    </Card>
  );
}

/** İki boy; bugün boş, bugün dolu ve ilk gün. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      <Card>
        <VisitedDays size="lg" today={today} days={[...week, today]} total={23} />
      </Card>
      <Card>
        <VisitedDays size="lg" today={today} days={week} total={22} />
      </Card>
      <Card>
        <VisitedDays today={today} days={['2026-12-21', '2026-12-22', '2026-12-23']} />
      </Card>
      <VisitedDays today={today} days={[]} />
    </Stack>
  ),
};
