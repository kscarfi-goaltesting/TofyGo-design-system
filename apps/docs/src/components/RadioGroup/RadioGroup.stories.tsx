import { radioSizes } from '@tofygo/core';
import { MoonIcon, SunIcon } from '@tofygo/icons';
import { Card, Grid, RadioGroup, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const levels = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];
const times = [
  { value: 'day', label: 'After school', description: 'Weekdays at 17:30.', icon: SunIcon },
  { value: 'night', label: 'Before bed', description: 'Weekdays at 20:00.', icon: MoonIcon },
];

const meta = {
  id: 'radio-group',
  title: 'Bileşenler/Form/RadioGroup',
  component: RadioGroup,
  args: { label: 'How hard?', options: levels, defaultValue: 'easy' },
  parameters: { center: true },
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithDescriptions: Story = { args: { label: 'When do you want to play?', options: times, defaultValue: 'day' } };
export const Horizontal: Story = { args: { orientation: 'horizontal' } };
/** Boylar, açıklamalı seçenek, sonuçlar, salt okunur ve kapalı hâller. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Grid itemWidth="md" gap="lg">
        {radioSizes.map((size) => (
          <RadioGroup key={size} label={`Size ${size}`} size={size} options={levels} defaultValue="medium" />
        ))}
        <Card>
          <RadioGroup label="When do you want to play?" options={times} defaultValue="day" />
        </Card>
        <RadioGroup label="Not yet" options={levels} status="not-yet" message="Pick one to go on." />
        <RadioGroup label="Correct" options={levels} status="correct" message="Good choice." defaultValue="easy" />
        <RadioGroup label="Read only" readOnly options={levels} defaultValue="medium" />
        <RadioGroup label="Disabled" disabled options={levels} defaultValue="medium" />
      </Grid>
      <RadioGroup label="Side by side" orientation="horizontal" options={levels} defaultValue="hard" />
    </Stack>
  ),
};
