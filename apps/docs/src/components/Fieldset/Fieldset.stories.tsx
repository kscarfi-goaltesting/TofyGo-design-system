import { Card, CheckboxGroup, Fieldset, Grid, RadioGroup, Stack, Switch, TextField } from '@ds/ui';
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
    </Grid>
  ),
};
