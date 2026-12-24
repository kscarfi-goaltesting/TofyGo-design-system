import { switchSizes } from '@tofygo/core';
import { Card, Divider, Stack, Switch } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'switch',
  title: 'Bileşenler/Form/Switch',
  component: Switch,
  args: { label: 'Sound', defaultChecked: true },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithDescription: Story = { args: { label: 'Reminders', description: 'One message a day, at 17:30.' }, parameters: { audience: 'adult' } };
export const Disabled: Story = { args: { disabled: true } };
/** Boylar, açık, kapalı ve kullanılamayan hâller, ayar kartı. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" horizontalFrom="md" align="start">
      <Stack gap="xs" align="stretch" grow>
        {switchSizes.map((size) => (
          <Switch key={size} size={size} label={`Size ${size}`} defaultChecked />
        ))}
        {switchSizes.map((size) => (
          <Switch key={size} size={size} label={`Size ${size}, off`} />
        ))}
        <Switch label="Disabled" disabled />
        <Switch label="Disabled, on" disabled defaultChecked />
      </Stack>
      <Stack grow align="stretch">
        <Card>
          <Stack gap="xs" align="stretch">
            <Switch label="Sound" description="Tofy talks out loud." defaultChecked />
            <Divider />
            <Switch label="Music" />
            <Divider />
            <Switch label="Read every new word out loud before the question" defaultChecked />
          </Stack>
        </Card>
      </Stack>
    </Stack>
  ),
};
