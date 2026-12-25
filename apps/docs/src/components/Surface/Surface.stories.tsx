import { surfaceEmblems, surfaceTones } from '@ds/core';
import { Button, Heading, Stack, Surface, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'surface',
  title: 'Bileşenler/Yazı ve düzen/Surface',
  component: Surface,
  args: {
    tone: 'brand',
    emblem: 'bottom-right',
    rounded: true,
    children: (
      <Stack gap="sm">
        <Heading level={2}>Istanbul is in your passport.</Heading>
        <Text>Twenty-three days on the road.</Text>
        <Stack direction="horizontal">
          <Button variant="accent">Open passport</Button>
        </Stack>
      </Stack>
    ),
  },
} satisfies Meta<typeof Surface>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Passport: Story = {};
export const Night: Story = { args: { tone: 'finale', emblem: 'top-right' } };
export const StreetLight: Story = {
  args: {
    tone: 'accent',
    emblem: 'top-right',
    children: (
      <Stack gap="sm">
        <Heading level={2}>Hi! I’m Tofy.</Heading>
        <Stack direction="horizontal">
          <Button>Open it</Button>
        </Stack>
      </Stack>
    ),
  },
};

export const Overview: Story = {
  render: () => (
    <Stack gap="sm">
      {surfaceTones.map((tone, index) => (
        <Surface key={tone} tone={tone} emblem={surfaceEmblems[1 + (index % 4)]} rounded>
          <Stack gap="xs">
            <Heading level={3}>{tone}</Heading>
            <Text>Twenty-three days on the road.</Text>
            <Stack direction="horizontal" gap="sm" wrap>
              <Button size="sm" variant={tone === 'brand' || tone === 'finale' ? 'accent' : 'primary'}>
                Continue
              </Button>
              <Button size="sm" variant="quiet">
                Skip
              </Button>
            </Stack>
          </Stack>
        </Surface>
      ))}
    </Stack>
  ),
};
