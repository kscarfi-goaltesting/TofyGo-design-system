import { pinInputSizes } from '@ds/core';
import { Grid, PinInput } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'pin-input',
  title: 'Bileşenler/Form/PinInput',
  component: PinInput,
  args: { label: 'Class code', description: 'Your teacher has it.' },
  parameters: { center: true },
} satisfies Meta<typeof PinInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Letters: Story = { args: { kind: 'letters', length: 6, defaultValue: 'BLUE' } };
export const Secret: Story = { args: { label: 'Parent code', description: undefined, secret: true, defaultValue: '24' }, parameters: { audience: 'adult' } };
/** Boylar, uzunluklar, sonuçlar, gizli, salt okunur ve kapalı hâller. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      {pinInputSizes.map((size) => (
        <PinInput key={size} label={`Size ${size}`} size={size} defaultValue="24" />
      ))}
      <PinInput label="Letters" kind="letters" length={6} defaultValue="BLUE" />
      <PinInput label="Six digits, big" length={6} size="xl" defaultValue="1204" />
      <PinInput label="Not yet" status="not-yet" message="Not yet. Look once more." defaultValue="1204" />
      <AdultOnly>
        <PinInput label="Code from your email" status="danger" message="This is not the code. Look at the last email." defaultValue="1204" />
      </AdultOnly>
      <PinInput label="Correct" status="correct" message="You are in!" defaultValue="1204" />
      <PinInput label="Secret" secret defaultValue="120" />
      <PinInput label="Read only" readOnly defaultValue="1204" />
      <PinInput label="Disabled" disabled defaultValue="12" />
    </Grid>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
