import { surfaceTones } from '@ds/core';
import { AspectRatio, Button, Grid, Heading, Stack, Surface, Text } from '@ds/ui';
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

export const Brand: Story = {};
export const Finale: Story = { args: { tone: 'finale', emblem: 'top-right' } };
export const Accent: Story = {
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

/** İzin dört köşesi. Söz izin karşısında durur, altında kalmaz. */
export const Corners: Story = {
  render: () => (
    <Grid itemWidth="sm">
      {(['top-left', 'top-right', 'bottom-left', 'bottom-right'] as const).map((corner) => (
        <AspectRatio key={corner} ratio="1:1">
          <Surface tone="calm" emblem={corner} padding="md" rounded fill>
            <Stack grow align={corner.endsWith('left') ? 'end' : 'start'} justify={corner.startsWith('top') ? 'end' : 'start'}>
              <Text strong>{corner}</Text>
            </Stack>
          </Surface>
        </AspectRatio>
      ))}
    </Grid>
  ),
};

/** Bütün tonlar. `page` sayfanın kendi zeminidir, bu yüzden kart gibi durmaz ve iz almaz. */
export const Overview: Story = {
  render: () => (
    <Stack gap="sm">
      {surfaceTones.map((tone, index) => (
        <Surface key={tone} tone={tone} emblem={tone === 'page' ? 'none' : index % 2 ? 'top-right' : 'bottom-right'} rounded>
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
