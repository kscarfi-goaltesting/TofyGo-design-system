import { audioButtonSizes } from '@tofygo/core';
import { AudioButton, Card, Image, Stack, Surface, Text, TofyProvider } from '@tofygo/ui';
import { silentAudio } from '../../media/demo-sound.ts';
import { words } from '../../media/index.ts';
import type { Meta, StoryObj } from '../../story.ts';

const word = silentAudio(1.2);

const meta = {
  id: 'audio-button',
  title: 'Bileşenler/Ses ve konuşma/AudioButton',
  component: AudioButton,
  args: { text: 'umbrella', source: 'umbrella.mp3' },
  decorators: [
    (Story) => (
      <TofyProvider createAudio={word}>
        <Story />
      </TofyProvider>
    ),
  ],
  parameters: { center: true },
} satisfies Meta<typeof AudioButton>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Örnek çalıcı sessizdir: basınca görünen her şey gerçektir, ses çıkmaz. */
export const Default: Story = {};
export const Playing: Story = { args: { size: 'xl', playing: true } };
export const Loading: Story = { args: { loading: true } };
export const Disabled: Story = { args: { disabled: true } };
/** Yavaş dinleme aynı kalıbın küçük ve sakin hâlidir. */
export const Slow: Story = {
  render: () => (
    <Stack direction="horizontal" gap="md" align="center">
      <AudioButton text="umbrella" source="umbrella.mp3" />
      <AudioButton text="umbrella" source="umbrella.mp3" slow />
    </Stack>
  ),
};
/** Ses gelmezse buton susmaz: ne olduğunu ve ne yapılacağını söyler. */
export const NoSound: Story = {
  render: () => (
    <TofyProvider createAudio={(_source, emit) => ({ play: () => emit({ type: 'error' }), pause: () => {}, seek: () => {}, setRate: () => {}, dispose: () => {} })}>
      <AudioButton text="umbrella" source="umbrella.mp3" />
    </TofyProvider>
  ),
};

/** Kelime kartında, bütün boylar ve durumlar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Surface tone="sun" paw="top-right" rounded>
        <Stack gap="sm" align="center">
          {/* token-dışı: hikâyede resmin genişliği */}
          <div style={{ width: '100%', maxWidth: 320 }}>
            <Image source={words.umbrella} alt="An umbrella" ratio="4:3" fit="contain" corner="none" />
          </div>
          <Text size="word">umbrella</Text>
          <Stack direction="horizontal" gap="md" align="center">
            <AudioButton text="umbrella" source="umbrella.mp3" />
            <AudioButton text="umbrella" source="umbrella.mp3" slow />
          </Stack>
        </Stack>
      </Surface>
      <Card>
        <Stack direction="horizontal" gap="md" align="center" wrap>
          {audioButtonSizes.map((size) => (
            <AudioButton key={size} text={`${size} umbrella`} size={size} />
          ))}
        </Stack>
      </Card>
      <Card>
        <Stack direction="horizontal" gap="lg" align="center" wrap>
          <AudioButton text="hat" size="md" playing />
          <AudioButton text="key" size="md" slow playing />
          <AudioButton text="map" size="md" loading />
          <AudioButton text="tea" size="md" disabled />
        </Stack>
      </Card>
    </Stack>
  ),
};
