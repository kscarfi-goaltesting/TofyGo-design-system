import { SoundWelcome, Stack } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import { PretendPlayer, type PretendPlayerProps } from '../SoundSettings/pretend-player.tsx';
import { Trying } from '../SoundSettings/trying.tsx';

const meta = {
  id: 'sound-welcome',
  title: 'Bileşenler/Durum/SoundWelcome',
  component: SoundWelcome,
  args: { onDone: () => {} },
  decorators: [
    (Story, { parameters }) => (
      <PretendPlayer {...(parameters.sound as Omit<PretendPlayerProps, 'children'> | undefined)}>
        <Story />
      </PretendPlayer>
    ),
  ],
  parameters: { bleed: true },
} satisfies Meta<typeof SoundWelcome>;
export default meta;
type Story = StoryObj<typeof meta>;

/** İlk açılış. "Hear a sound" gerçekten çalar; hiçbir ses kendiliğinden başlamaz. */
export const Default: Story = {};
/** Ayar kartının yerinde: başka bir ekranın içinde. */
export const Medium: Story = { args: { size: 'md' }, parameters: { bleed: false } };
/** Örnek çalarken karakter dinler, butonun çevresinde izi açılır. */
export const Playing: Story = {
  args: { size: 'md' },
  parameters: { bleed: false, sound: { on: {}, silent: true } },
  render: (args) => (
    <Trying>
      <SoundWelcome {...args} />
    </Trying>
  ),
};
/** İki yer yan yana: ekran ve kart. */
export const Overview: Story = {
  parameters: { bleed: false },
  render: (args) => (
    <Stack gap="lg" align="stretch">
      <SoundWelcome {...args} size="md" />
      <SoundWelcome {...args} />
    </Stack>
  ),
};
