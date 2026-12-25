import { datePickerSizes } from '@ds/core';
import { DatePicker, Grid, OverlayPreview, Stack } from '@ds/ui';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'date-picker',
  title: 'Bileşenler/Form/DatePicker',
  component: DatePicker,
  args: { label: 'Report day', defaultValue: '2026-12-17' },
  parameters: { center: true, audience: 'adult' },
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Yazmaya başlamadan önce biçim alanda görünür. */
export const Empty: Story = { args: { defaultValue: null, description: 'We send the first report on this day.' } };
/** Butona basınca: geniş pencerede alanın altında, dar pencerede alttan gelen panelde. Boş bırakılabilen alanda silme butonu da vardır. */
export const Open: Story = {
  args: { optional: true },
  render: (args) => (
    <OverlayPreview>
      <Stack gap="xs">
        <DatePicker {...args} />
      </Stack>
    </OverlayPreview>
  ),
};

/** Boylar, boş ve sonuç hâlleri, salt okunur ve kapalı. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      {datePickerSizes.map((size) => (
        <DatePicker key={size} label={`Size ${size}`} size={size} defaultValue="2026-12-17" />
      ))}
      <DatePicker label="Nothing picked yet" description="We send the first report on this day." />
      <DatePicker label="First lesson" optional defaultValue="2027-01-04" />
      <DatePicker label="Needs a change" status="danger" message="Choose January 4, 2027 or later." defaultValue="2026-12-17" />
      <DatePicker label="Correct" status="correct" message="The report comes on this day." defaultValue="2027-01-08" />
      <DatePicker label="Read only" readOnly defaultValue="2026-09-14" />
      <DatePicker label="Disabled" disabled defaultValue="2026-12-17" />
    </Grid>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
