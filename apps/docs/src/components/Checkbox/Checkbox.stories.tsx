import { checkboxSizes } from '@ds/core';
import { Checkbox, Stack } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'checkbox',
  title: 'Bileşenler/Form/Checkbox',
  component: Checkbox,
  args: { label: 'Show the words too' },
  parameters: { center: true },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const WithDescription: Story = { args: { label: 'Email me a weekly report', description: 'One short email every Sunday.', defaultChecked: true }, parameters: { audience: 'adult' } };
export const Indeterminate: Story = { args: { label: 'Whole class', description: '2 of 24 students picked.', indeterminate: true }, parameters: { audience: 'adult' } };
export const NotYet: Story = { args: { label: 'I read it out loud', status: 'not-yet', message: 'Read it once, then tick.' } };
export const Danger: Story = { args: { label: 'I agree to the terms', status: 'danger', message: 'Tick this box to go on.' }, parameters: { audience: 'adult' } };
export const Correct: Story = { args: { label: 'I read it out loud', status: 'correct', message: 'Good reading.', defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };
/** Adı yanındaki satır söylüyor: ekranda görünmez, ekran okuyucu okur. */
export const HiddenLabel: Story = { args: { label: 'Select Deniz', hideLabel: true }, parameters: { audience: 'adult' } };

/** Bütün boylar ve durumlar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" horizontalFrom="md" align="start">
      <Stack gap="xs" grow>
        {checkboxSizes.map((size) => (
          <Checkbox key={size} size={size} label={`Size ${size}`} />
        ))}
        {checkboxSizes.map((size) => (
          <Checkbox key={size} size={size} label={`Size ${size}, picked`} defaultChecked />
        ))}
        <Checkbox label="Some are picked" indeterminate />
        <Checkbox label="Disabled" disabled />
        <Checkbox label="Disabled, picked" disabled defaultChecked />
      </Stack>
      <Stack gap="xs" grow>
        <Checkbox label="Show the words too" description="You see them while you listen." defaultChecked />
        <Checkbox label="Not yet" status="not-yet" message="Read it once, then tick." />
        <Checkbox label="Correct" status="correct" message="Good reading." defaultChecked />
        <Checkbox label="A long name wraps to a second line and the box stays with the first one" description="The text under it wraps the same way, and nothing moves to the side." />
        <AdultOnly>
          <Checkbox label="I agree to the terms" status="danger" message="Tick this box to go on." />
        </AdultOnly>
      </Stack>
    </Stack>
  ),
};
