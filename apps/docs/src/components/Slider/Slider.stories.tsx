import { sliderSizes } from '@tofygo/core';
import { Card, Grid, Slider, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const minutes = (value: number) => `${value} minutes`;
const percent = (value: number) => `${value}%`;

const meta = {
  id: 'slider',
  title: 'Bileşenler/Form/Slider',
  component: Slider,
  args: { label: 'Volume', defaultValue: 60, formatValue: percent },
} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** On ya da daha az adım varsa her adımın yeri görünür ve geçerken elde hissedilir. */
export const Steps: Story = { args: { label: 'Daily goal', min: 5, max: 30, step: 5, defaultValue: 10, formatValue: minutes } };
/** Değer kelimeyle de yazılabilir. */
export const Words: Story = { args: { label: 'How fast?', min: 0, max: 2, defaultValue: 1, formatValue: (value) => ['Slow', 'Normal', 'Fast'][value]! } };
export const Disabled: Story = { args: { disabled: true } };
export const LongLabel: Story = {
  args: { label: 'Bir çocuğun bir günde uygulamada geçireceği en uzun süre', min: 5, max: 60, step: 5, defaultValue: 20, formatValue: (value) => `${value} dakika` },
  parameters: { audience: 'adult' },
};

/** Üç boy, adımlı, kapalı ve kart içinde. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      <Stack gap="lg">
        {sliderSizes.map((size) => (
          <Slider key={size} label={`Volume, ${size}`} size={size} defaultValue={60} formatValue={percent} />
        ))}
      </Stack>
      <Stack gap="lg">
        <Card>
          <Stack>
            <Slider label="Daily goal" min={5} max={30} step={5} defaultValue={15} formatValue={minutes} />
            <Text tone="soft">Short days count too.</Text>
          </Stack>
        </Card>
        <Slider label="Closed" defaultValue={40} formatValue={percent} disabled />
        <Slider label="At the start" defaultValue={0} formatValue={percent} />
      </Stack>
    </Grid>
  ),
};
