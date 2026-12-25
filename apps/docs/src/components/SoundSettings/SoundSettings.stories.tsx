import { AppProvider, Card, Heading, SoundSettings, Stack } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import { PretendPlayer, type PretendPlayerProps } from './pretend-player.tsx';
import { Trying } from './trying.tsx';

const meta = {
  id: 'sound-settings',
  title: 'Bileşenler/Form/SoundSettings',
  component: SoundSettings,
  decorators: [
    (Story, { parameters }) => (
      <PretendPlayer {...(parameters.sound as Omit<PretendPlayerProps, 'children'> | undefined)}>
        <Story />
      </PretendPlayer>
    ),
  ],
} satisfies Meta<typeof SoundSettings>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Sayfanın gerçek ayarları: buton gerçekten çalar, anahtar bu sayfanın seslerini açar. */
export const Default: Story = {};
export const Checked: Story = { parameters: { sound: { on: { effects: true, haptics: true, music: true } } } };
/** Cihazda titreşim yok. Satır durur, nedeni yazar. */
export const Unavailable: Story = { parameters: { sound: { on: { effects: true }, missing: ['haptics'] } } };
/** Uygulama müzik kurmadı: açılacak bir şey yoktur, satır da yoktur. */
export const WithoutMusic: Story = { parameters: { sound: { on: { effects: true }, absent: ['music'] } } };
/** Örnek çalarken butonun çevresinde izi açılır. */
export const Playing: Story = {
  parameters: { sound: { on: {}, silent: true } },
  render: (args) => (
    <Trying>
      <SoundSettings {...args} />
    </Trying>
  ),
};
/** Uygulama oynatıcı vermedi: üçü de kapalıdır, geliştirici konsolda uyarılır. */
export const Disabled: Story = {
  render: (args) => (
    <AppProvider player={{ play: () => 0 }}>
      <SoundSettings {...args} />
    </AppProvider>
  ),
};
/** Ayarlar ekranındaki kart; yanında titreşimi olmayan bir cihaz. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md" horizontalFrom="lg" align="stretch">
      <Stack grow>
        <Card>
          <Stack gap="xs" align="stretch">
            <Heading level={2} size="card">
              Sounds
            </Heading>
            <PretendPlayer on={{ effects: true, haptics: true }}>
              <SoundSettings />
            </PretendPlayer>
          </Stack>
        </Card>
      </Stack>
      <Stack grow>
        <Card>
          <Stack gap="xs" align="stretch">
            <Heading level={2} size="card">
              Sounds
            </Heading>
            <PretendPlayer on={{ music: true }} missing={['haptics']}>
              <SoundSettings />
            </PretendPlayer>
          </Stack>
        </Card>
      </Stack>
    </Stack>
  ),
};
