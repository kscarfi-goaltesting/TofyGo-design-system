import { numberPadSizes } from '@tofygo/core';
import { Card, Grid, Heading, NumberPad, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'number-pad',
  title: 'Bileşenler/Form/NumberPad',
  component: NumberPad,
  args: { label: 'Your answer', defaultValue: '24' },
  parameters: { center: true },
} satisfies Meta<typeof NumberPad>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithCheck: Story = { args: { defaultValue: '', maxLength: 2, onSubmit: () => {} } };
/** Boylar, onay tuşu, boş ve kapalı hâller, kartın içinde. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      {numberPadSizes.map((size) => (
        <NumberPad key={size} label={`Size ${size}`} size={size} defaultValue="24" />
      ))}
      <Card>
        <Stack gap="md" align="stretch">
          <Heading level={2} size="card">
            How many trains?
          </Heading>
          <NumberPad label="Your answer" maxLength={2} defaultValue="7" onSubmit={() => {}} />
        </Stack>
      </Card>
      <NumberPad label="Empty" maxLength={2} onSubmit={() => {}} />
      <NumberPad label="Disabled" disabled defaultValue="24" onSubmit={() => {}} />
    </Grid>
  ),
};
