import { useState } from 'react';
import { Button, Card, CheckboxGroup, Fieldset, Grid, RadioGroup, Stack, Switch, TextField } from '@ds/ui';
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
/** Ad boşken butona basınca sonuç gelir. Ad yazılınca solar. */
export const Checking: Story = {
  render: function Render(args) {
    const [name, setName] = useState('');
    const [checked, setChecked] = useState(false);
    const missing = checked && !name;
    return (
      <Stack>
        <Fieldset {...args} status={missing ? 'danger' : undefined} message={missing ? 'Add a name to go on.' : undefined}>
          <TextField label="First name" autoComplete="off" value={name} onChange={setName} />
        </Fieldset>
        <Button onPress={() => setChecked(true)}>Continue</Button>
      </Stack>
    );
  },
};

/** Kartın içinde, sonuçlu, kapalı ve çocuk ekranında. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      <Card>
        <Fieldset legend="Your child" description="Only you can see this.">
          <TextField label="First name" />
          <TextField label="School" optional />
        </Fieldset>
      </Card>
      <Card>
        <Fieldset legend="Email" status="danger" message="Add a name to go on.">
          <TextField label="Your name" status="danger" message="Write the name you use at school." />
          <Switch label="Weekly report" defaultChecked />
        </Fieldset>
      </Card>
      <Card>
        <Fieldset legend="Class" disabled description="Your school fills this in.">
          <TextField label="Class name" defaultValue="Class 4A" />
          <RadioGroup label="Day" options={[{ value: 'mon', label: 'Monday' }, { value: 'wed', label: 'Wednesday' }]} defaultValue="mon" />
        </Fieldset>
      </Card>
      <Stack align="stretch">
        <Fieldset legend="About you">
          <TextField label="Your favourite word" />
          <CheckboxGroup label="What do you like?" options={[{ value: 'songs', label: 'Songs' }, { value: 'maps', label: 'Maps' }]} />
        </Fieldset>
      </Stack>
      <Stack align="stretch">
        <Fieldset legend="Two words" status="not-yet" message="Not yet. Write one more word.">
          <TextField label="First word" defaultValue="bridge" />
          <TextField label="Second word" />
        </Fieldset>
      </Stack>
      <Stack align="stretch">
        <Fieldset legend="Two cities" status="correct" message="Both cities are on the map.">
          <TextField label="First city" defaultValue="Istanbul" />
          <TextField label="Second city" defaultValue="London" />
        </Fieldset>
      </Stack>
    </Grid>
  ),
};
