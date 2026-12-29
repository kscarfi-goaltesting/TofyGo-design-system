import { stepperSizes, useStepper } from '@ds/core';
import { Button, Card, Grid, Stack, Stepper, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const steps = [
  { id: 'class', label: 'Name your class', description: 'Example: Class 4B' },
  { id: 'children', label: 'Add the children', description: 'Two letters are enough' },
  { id: 'letter', label: 'Print the letter', description: 'One page for each home' },
];
const trip = [
  { id: 'city', label: 'Pick a city' },
  { id: 'voice', label: 'Try the microphone' },
  { id: 'go', label: 'Get on board' },
];

const meta = {
  id: 'stepper',
  title: 'Bileşenler/Gezinme/Stepper',
  component: Stepper,
  args: { label: 'Get ready', steps: trip, current: 'voice' },
} satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Her adımın bir satırlık açıklaması. */
export const WithDescriptions: Story = { args: { label: 'Set up your class', steps, current: 'children' }, parameters: { audience: 'adult' } };
/** Dikey: adımların açıklaması varsa ya da sütun darsa. */
export const Vertical: Story = { args: { label: 'Set up your class', steps, current: 'children', orientation: 'vertical' }, parameters: { audience: 'adult' } };
export const FirstStep: Story = { args: { current: 'city' } };
export const Done: Story = { args: { current: 'go', done: true } };
export const FiveSteps: Story = {
  args: { label: 'Rapor kur', steps: ['Sınıfı seç', 'Haftayı seç', 'Becerileri seç', 'Önizle', 'Yazdır'].map((label, index) => ({ id: String(index), label })), current: '2' },
  parameters: { audience: 'adult' },
};
/** Adım bitince daire dolar, çizgi yeni adıma uzanır. */
export const Live: Story = {
  render: function Render(args) {
    const { step, isDone, next, previous } = useStepper({ count: trip.length });
    return (
      <Card>
        <Stack gap="md">
          <Stepper {...args} current={trip[Math.min(step, trip.length - 1)]!.id} done={isDone} />
          <Text>{isDone ? 'All aboard!' : 'Take your time.'}</Text>
          <Stack direction="horizontal" gap="sm" wrap>
            <Button variant="quiet" onPress={previous}>
              Back
            </Button>
            <Button onPress={next}>Next</Button>
          </Stack>
        </Stack>
      </Card>
    );
  },
};

/** İki boy, iki yön, üç hâl. */
export const Overview: Story = {
  render: () => (
    <Stack gap="xl">
      {stepperSizes.map((size) => (
        <Stepper key={size} label={`Set up, ${size}`} size={size} steps={steps} current="children" />
      ))}
      <Stepper label="First step" steps={trip} current="city" />
      <Stepper label="All done" steps={trip} current="go" done />
      <Grid itemWidth="md" gap="lg">
        {stepperSizes.map((size) => (
          <Stepper key={size} label={`Set up, vertical, ${size}`} size={size} steps={steps} current="children" orientation="vertical" />
        ))}
        <Stepper label="All done, vertical" steps={trip} current="go" done orientation="vertical" />
      </Grid>
    </Stack>
  ),
};
