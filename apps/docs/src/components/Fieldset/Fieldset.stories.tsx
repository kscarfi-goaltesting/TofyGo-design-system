import { useState } from 'react';
import { Button, Card, CheckboxGroup, Fieldset, Grid, RadioGroup, Stack, TextField } from '@ds/ui';
import { ChildOnly } from '../../adult-only.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'fieldset',
  title: 'Bileşenler/Form/Fieldset',
  component: Fieldset,
  parameters: { audience: 'adult' },
  args: {
    legend: 'Your child',
    description: 'Only you can see this.',
    children: (
      <>
        <TextField label="First name" autoComplete="off" />
        <TextField label="School" optional />
      </>
    ),
  },
} satisfies Meta<typeof Fieldset>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
/** İkisi de boşken butona basınca grubun sonucu gelir. Biri yazılınca solar. */
export const Checking: Story = {
  render: function Render(args) {
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [checked, setChecked] = useState(false);
    const missing = checked && !email && !phone;
    return (
      <Stack>
        <Fieldset {...args} legend="Weekly report" description="One of them is enough." status={missing ? 'danger' : undefined} message={missing ? 'Add an email or a phone number.' : undefined}>
          <TextField label="Email" kind="email" autoComplete="off" value={email} onChange={setEmail} />
          <TextField label="Phone" kind="phone" autoComplete="off" value={phone} onChange={setPhone} />
        </Fieldset>
        <Button onPress={() => setChecked(true)}>Continue</Button>
      </Stack>
    );
  },
};

/** Kartın içinde, sonuçlu, kapalı ve çocuk ekranında. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Grid itemWidth="md" maxColumns={3} gap="lg">
        <Card>
          <Fieldset legend="Your child" description="Only you can see this.">
            <TextField label="First name" />
            <TextField label="School" optional />
          </Fieldset>
        </Card>
        <Card>
          <Fieldset legend="Weekly report" description="One of them is enough." status="danger" message="Add an email or a phone number.">
            <TextField label="Email" kind="email" />
            <TextField label="Phone" kind="phone" />
          </Fieldset>
        </Card>
        <Card>
          <Fieldset legend="Class" disabled description="Your school fills this in.">
            <TextField label="Class name" defaultValue="Class 4A" />
            <RadioGroup label="Day" options={[{ value: 'mon', label: 'Monday' }, { value: 'wed', label: 'Wednesday' }]} defaultValue="mon" />
          </Fieldset>
        </Card>
      </Grid>
      <ChildOnly>
        <Grid itemWidth="md" maxColumns={3} gap="lg">
          <Fieldset legend="About you">
            <TextField label="Your favourite word" />
            <CheckboxGroup label="What do you like?" options={[{ value: 'songs', label: 'Songs' }, { value: 'maps', label: 'Maps' }]} />
          </Fieldset>
          <Fieldset legend="Two words" status="not-yet" message="Not yet. Write one more word.">
            <TextField label="First word" defaultValue="bridge" />
            <TextField label="Second word" />
          </Fieldset>
          <Fieldset legend="Two cities" status="correct" message="Both cities are on the map.">
            <TextField label="First city" defaultValue="Istanbul" />
            <TextField label="Second city" defaultValue="London" />
          </Fieldset>
        </Grid>
      </ChildOnly>
    </Stack>
  ),
};
