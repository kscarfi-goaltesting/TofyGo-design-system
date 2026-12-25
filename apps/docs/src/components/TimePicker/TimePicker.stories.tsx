import { timePickerSizes } from '@ds/core';
import { TimePicker, Grid, OverlayPreview, Stack } from '@ds/ui';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'time-picker',
  title: 'Bileşenler/Form/TimePicker',
  component: TimePicker,
  args: { label: 'Reminder', defaultValue: '18:30' },
  parameters: { center: true, audience: 'adult' },
} satisfies Meta<typeof TimePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Yazmaya başlamadan önce biçim alanda görünür. */
export const Empty: Story = { args: { defaultValue: null, description: 'We send one reminder a day.' } };
/** Butona basınca liste seçili saati ortada açar. Dar pencerede alttan gelir. Boş bırakılabilen alanda silme butonu da vardır. */
export const Open: Story = {
  args: { optional: true },
  render: (args) => (
    <OverlayPreview>
      <Stack gap="xs">
        <TimePicker {...args} />
      </Stack>
    </OverlayPreview>
  ),
};

/** Boylar, boş ve sonuç hâlleri, salt okunur ve kapalı. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      {timePickerSizes.map((size) => (
        <TimePicker key={size} label={`Size ${size}`} size={size} defaultValue="18:30" />
      ))}
      <TimePicker label="Nothing picked yet" description="No reminders after this time." />
      <TimePicker label="Quiet from" optional defaultValue="20:00" />
      <TimePicker label="Needs a change" status="danger" message="Choose 08:00 or later." defaultValue="06:30" />
      <TimePicker label="Correct" status="correct" message="We will write at this time." defaultValue="17:00" />
      <TimePicker label="Read only" readOnly defaultValue="09:00" />
      <TimePicker label="Disabled" disabled defaultValue="16:00" />
    </Grid>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
