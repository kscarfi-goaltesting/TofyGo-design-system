import { numberInputSizes } from '@ds/core';
import { Grid, NumberInput } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'number-input',
  title: 'Bileşenler/Form/NumberInput',
  component: NumberInput,
  args: { label: 'Daily time', defaultValue: 20, min: 5, max: 60, step: 5, unit: 'minutes' },
  parameters: { center: true },
} satisfies Meta<typeof NumberInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { label: 'Children in the class', defaultValue: null, min: 1, max: 40, step: 1, unit: undefined } };
/** Boylar, sınırlar, sonuçlar, salt okunur ve kapalı hâller. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      {numberInputSizes.map((size) => (
        <NumberInput key={size} label={`Size ${size}`} size={size} defaultValue={20} min={5} max={60} step={5} unit="minutes" />
      ))}
      <NumberInput label="At the lowest" defaultValue={5} min={5} max={60} step={5} unit="minutes" />
      <NumberInput label="Children in the class" description="Without the teacher." defaultValue={24} min={1} max={40} />
      <NumberInput label="Not yet" defaultValue={null} status="not-yet" message="Add a number to go on." />
      <AdultOnly>
        <NumberInput label="Class size" defaultValue={null} status="danger" message="Add a number to go on." />
      </AdultOnly>
      <NumberInput label="Correct" defaultValue={24} status="correct" message="This matches your list." />
      <NumberInput label="Read only" defaultValue={24} readOnly />
      <NumberInput label="Disabled" defaultValue={24} disabled unit="children" />
    </Grid>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
