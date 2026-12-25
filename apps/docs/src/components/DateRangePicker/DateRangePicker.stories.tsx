import { useState } from 'react';
import { datePickerSizes, rangeLength, type DayRange } from '@ds/core';
import { Card, DateRangePicker, Grid, OverlayPreview, Stack, Text } from '@ds/ui';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const december = { start: '2026-12-01', end: '2026-12-23' };
const presets = [
  { label: 'This week', value: { start: '2026-12-21', end: '2026-12-27' } },
  { label: 'Last week', value: { start: '2026-12-14', end: '2026-12-20' } },
  { label: 'December', value: { start: '2026-12-01', end: '2026-12-31' } },
  { label: 'First term', value: { start: '2026-09-14', end: '2027-01-15' } },
];
const isWeekend = (day: string) => [0, 6].includes(new Date(`${day}T12:00:00Z`).getUTCDay());

const meta = {
  id: 'date-range-picker',
  title: 'Bileşenler/Form/DateRangePicker',
  component: DateRangePicker,
  args: { label: 'Report days', defaultValue: december },
  parameters: { center: true, audience: 'adult' },
} satisfies Meta<typeof DateRangePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Yazmaya başlamadan önce iki ucun biçimi alanda görünür. */
export const Empty: Story = { args: { defaultValue: null, description: 'The report covers these days.' } };
/** Sık istenen aralıklar takvimin yanında durur. Basınca aralık seçilir ve panel kapanır. */
export const Presets: Story = { args: { presets } };
/** Butona basınca: geniş pencerede iki ay yan yana, dar pencerede tek ay. */
export const Open: Story = {
  args: { presets },
  render: (args) => (
    <OverlayPreview>
      <Stack gap="xs">
        <DateRangePicker {...args} />
      </Stack>
    </OverlayPreview>
  ),
};
/** Hafta sonu ders yok: iki uç hafta içinde seçilir. Arada kalan hafta sonu aralıktadır ama soluktur. */
export const Unavailable: Story = {
  args: { label: 'Lesson days', defaultValue: { start: '2026-12-09', end: '2026-12-22' }, min: '2026-12-03', max: '2027-01-15', isUnavailable: isWeekend },
  render: Open.render!,
};
export const Danger: Story = { args: { status: 'danger', message: 'Pick 31 days or fewer.', defaultValue: { start: '2026-11-01', end: '2026-12-23' } } };
export const Correct: Story = { args: { status: 'correct', message: 'The report for these days is ready.' } };
export const ReadOnly: Story = { args: { readOnly: true } };
export const Disabled: Story = { args: { disabled: true, description: 'You can pick days after the first lesson.', defaultValue: null } };
export const LongText: Story = {
  args: { label: 'Kahramanmaraş öğretmenlerinin raporda göreceği günler', description: 'Raporda yalnızca bu günlerde yapılan ödevler ve dinlenen kelimeler yer alır.', status: 'danger', message: 'Bir dönemden uzun aralıkların raporu hazırlanamıyor. Daha kısa bir aralık seç.' },
};

function Report() {
  const [days, setDays] = useState<DayRange | null>(december);
  return (
    <Card>
      <Stack>
        <DateRangePicker label="Report days" value={days} onChange={setDays} presets={presets} />
        <Text>{days ? `The report covers ${rangeLength(days)} days.` : 'Pick the days to see the report.'}</Text>
      </Stack>
    </Card>
  );
}
/** Raporun üstünde: aralık değişince rapor da değişir. */
export const OnReport: Story = { render: () => <Report /> };

/** Boylar, boş ve sonuç hâlleri, salt okunur ve kapalı. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      {datePickerSizes.map((size) => (
        <DateRangePicker key={size} label={`Size ${size}`} size={size} defaultValue={december} />
      ))}
      <DateRangePicker label="Nothing picked yet" description="The report covers these days." />
      <DateRangePicker label="Quiet days" optional defaultValue={{ start: '2026-12-26', end: '2027-01-03' }} />
      <DateRangePicker label="Needs a change" status="danger" message="Pick 31 days or fewer." defaultValue={{ start: '2026-11-01', end: '2026-12-23' }} />
      <DateRangePicker label="Correct" status="correct" message="The report for these days is ready." defaultValue={december} />
      <DateRangePicker label="Read only" readOnly defaultValue={december} />
      <DateRangePicker label="Disabled" disabled defaultValue={december} />
    </Grid>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
