import { audioPlayerSizes } from '@tofygo/core';
import { AudioPlayer, Stack, TofyProvider } from '@tofygo/ui';
import { silentAudio } from '../../media/demo-sound.ts';
import type { Meta, StoryObj } from '../../story.ts';

const transcript = 'Deniz has a small blue boat. Every morning she sails to the island.\nOne day she hears a sound. It is a little seal, and it is hungry.\nDeniz gives it a fish. Now they sail together.';
const story = silentAudio(105);

const meta = {
  id: 'audio-player',
  title: 'Bileşenler/Veri ve içerik/AudioPlayer',
  component: AudioPlayer,
  args: { title: 'The little seal', source: 'the-little-seal.mp3', transcript },
  decorators: [
    (Story) => (
      <TofyProvider createAudio={story}>
        <Story />
      </TofyProvider>
    ),
  ],
} satisfies Meta<typeof AudioPlayer>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Örnek çalıcı sessizdir: süre ilerler, ses çıkmaz. */
export const Default: Story = {};
export const Large: Story = { args: { size: 'lg' } };
/** Hız istenmiyorsa buton hiç görünmez. */
export const OneSpeed: Story = { args: { speeds: [1] } };
/** Ses gelmezse çubuk değil cümle söyler; yazılı metin yine okunur. */
export const NoSound: Story = {
  render: () => (
    <TofyProvider createAudio={(_source, emit) => ({ play: () => emit({ type: 'error' }), pause: () => {}, seek: () => {}, setRate: () => {}, dispose: () => {} })}>
      <AudioPlayer title="The little seal" source="the-little-seal.mp3" transcript={transcript} />
    </TofyProvider>
  ),
};
/** İki boy ve uzun başlık. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      {audioPlayerSizes.map((size) => (
        <AudioPlayer key={size} size={size} title={size === 'md' ? 'The little seal' : 'A long walk to the lighthouse'} source={`${size}.mp3`} transcript={transcript} />
      ))}
    </Stack>
  ),
};
