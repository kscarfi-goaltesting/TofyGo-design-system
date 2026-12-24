import { sliderSizes } from '@tofygo/core';
import { Card, Grid, RangeSlider, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const minutes = (value: number) => `${value} min`;

const meta = {
  id: 'range-slider',
  title: 'Bileşenler/Form/RangeSlider',
  component: RangeSlider,
  parameters: { audience: 'adult' },
  args: { label: 'Ages', min: 8, max: 15, defaultValue: [9, 12] },
} satisfies Meta<typeof RangeSlider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Yirmiden çok adımda noktalar çizilmez, değer üstte yazar. */
export const ManySteps: Story = { args: { label: 'Time in the app', min: 0, max: 60, defaultValue: [10, 25], formatValue: minutes } };
/** Topuzların adı işe göre değişebilir. */
export const OwnNames: Story = { args: { label: 'Haftalar', startLabel: 'İlk hafta', endLabel: 'Son hafta', min: 1, max: 12, defaultValue: [3, 6] } };
export const Disabled: Story = { args: { disabled: true } };

/** Üç boy, bitişik topuzlar ve kapalı hâli. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      <Stack gap="lg">
        {sliderSizes.map((size) => (
          <RangeSlider key={size} label={`Ages, ${size}`} size={size} min={8} max={15} defaultValue={[9, 12]} />
        ))}
      </Stack>
      <Card>
        <Stack gap="lg">
          <RangeSlider label="Time in the app" min={0} max={60} defaultValue={[10, 25]} formatValue={minutes} />
          <RangeSlider label="Same value" min={0} max={60} defaultValue={[30, 30]} formatValue={minutes} />
          <RangeSlider label="Closed" min={8} max={15} defaultValue={[9, 12]} disabled />
        </Stack>
      </Card>
    </Grid>
  ),
};
