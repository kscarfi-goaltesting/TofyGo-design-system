import { calendarSizes, type DayString } from '@tofygo/core';
import { Calendar, Card, Grid, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const isWeekend = (day: DayString) => [0, 6].includes(new Date(`${day}T00:00:00Z`).getUTCDay());

const meta = {
  id: 'calendar',
  title: 'Bileşenler/Form/Calendar',
  component: Calendar,
  args: { label: 'Report day', defaultValue: '2026-12-17' },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof Calendar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Hafta sonu seçilemez. Üstüne gelince nedeni takvimin altında yazar. */
export const Unavailable: Story = { args: { label: 'Lesson day', isUnavailable: isWeekend, min: '2026-12-07', max: '2027-01-22' } };
/** Değer yokken takvim bugünün ayında açılır. */
export const Empty: Story = { args: { defaultValue: null } };

/** İki boy, seçilemeyen günler ve kartın içi. Telefonda kartın içine yedi gün sığmaz: gün, ay ve yıl ayrı seçilir. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="lg" maxColumns={2} gap="xl">
      {calendarSizes.map((size) => (
        <Stack key={size} gap="sm">
          <Text strong>Size {size}</Text>
          <Calendar label={`Report day, ${size}`} size={size} defaultValue="2026-12-17" />
        </Stack>
      ))}
      <Stack gap="sm">
        <Text strong>Lesson days only</Text>
        <Calendar label="Lesson day" defaultValue="2026-12-17" min="2026-12-07" max="2027-01-22" isUnavailable={isWeekend} />
      </Stack>
      <Stack gap="sm">
        <Text strong>In a card</Text>
        <Card>
          <Calendar label="Next report" defaultValue="2026-12-17" />
        </Card>
      </Stack>
    </Grid>
  ),
};
