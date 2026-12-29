import { surfaceTones } from '@ds/core';
import { AspectRatio, Button, Grid, Heading, Stack, Surface, Text, TextField } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'surface',
  title: 'Bileşenler/Yazı ve düzen/Surface',
  component: Surface,
  args: {
    tone: 'brand',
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
export const Finale: Story = { args: { tone: 'finale' } };
export const Accent: Story = {
  args: {
    tone: 'accent',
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

/** Uygulamanın kapağı. Dev iz yalnızca burada durur. */
export const Cover: Story = {
  args: {
    tone: 'welcome',
    emblem: 'bottom-right',
    padding: 'lg',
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

/** Kapağın dev izi dört köşeden taşabilir. Söz izin karşısında durur, altında kalmaz. */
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

/** Yetişkinin formu renkli zeminde. Koyu ve canlı zeminde kırmızı okunmaz: hata cümlesi yazının rengine geçer, ikonu kalır. */
export const WithForm: Story = {
  parameters: { audience: 'adult' },
  render: () => (
    <Grid itemWidth="md">
      {(['brand', 'welcome', 'accent', 'calm'] as const).map((tone) => (
        <Surface key={tone} tone={tone} rounded>
          <Stack gap="sm">
            <TextField label="Class name" status="danger" message="Write a class name." optional />
            <Stack direction="horizontal" gap="sm" wrap>
              <Button size="sm">Save class</Button>
              <Button size="sm" variant="secondary">
                Cancel
              </Button>
            </Stack>
          </Stack>
        </Surface>
      ))}
    </Grid>
  ),
};

/** Bütün tonlar. `page` sayfanın kendi zeminidir, bu yüzden kart gibi durmaz. */
export const Overview: Story = {
  render: () => (
    <Stack gap="sm">
      {surfaceTones.map((tone) => (
        <Surface key={tone} tone={tone} rounded>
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
