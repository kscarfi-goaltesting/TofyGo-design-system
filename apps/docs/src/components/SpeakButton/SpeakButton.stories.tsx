import { speakPhases } from '@tofygo/core';
import { AudioButton, Card, Grid, SpeakButton, Stack, Surface, Text, TofyProvider, useSpeech } from '@tofygo/ui';
import { pretendSpeech, silentAudio } from '../../media/demo-sound.ts';
import type { Meta, StoryObj } from '../../story.ts';

const nothing = () => {};
const meta = {
  id: 'speak-button',
  title: 'Bileşenler/Ses ve konuşma/SpeakButton',
  component: SpeakButton,
  args: { text: 'I like cats.', phase: 'idle', onStart: nothing, onStop: nothing, onSkip: nothing },
  parameters: { center: true },
} satisfies Meta<typeof SpeakButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Listening: Story = { args: { phase: 'listening', level: 0.7 } };
export const Heard: Story = { args: { phase: 'heard' } };
export const Denied: Story = { args: { phase: 'denied' } };
/** Kaydın saklanıp saklanmadığını uygulama yazar. Buradaki cümle örnektir. */
export const PrivacyNote: Story = { args: { privacyNote: 'Example: your voice stays on this phone.' } };

const word = silentAudio(1.6);
function Try() {
  const speech = useSpeech({ createSpeech: pretendSpeech });
  return (
    <TofyProvider createAudio={word}>
      <Surface tone="paper" paw="top-right" rounded>
        <Stack gap="lg" align="center">
          <Stack direction="horizontal" gap="sm" align="center">
            <AudioButton text="I like cats." source="i-like-cats.mp3" size="md" />
            <Text size="question">I like cats.</Text>
          </Stack>
          <SpeakButton text="I like cats." phase={speech.phase} onStart={speech.start} onStop={speech.stop} level={speech.level} />
        </Stack>
      </Surface>
    </TofyProvider>
  );
}
/** Dokun, konuş, yeniden dokun. Örnek mikrofon gerçek değildir, ses yüksekliğini kendisi üretir. */
export const Interactive: Story = { render: () => <Try /> };

/** Konuşmanın bütün hâlleri ve küçük boy. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="md">
      {speakPhases.map((phase) => (
        <Card key={phase}>
          <Stack align="center">
            <SpeakButton text={`${phase}: I like cats.`} phase={phase} level={0.6} onStart={nothing} onStop={nothing} onSkip={nothing} />
          </Stack>
        </Card>
      ))}
      <Card>
        <Stack align="center">
          <SpeakButton text="Small: I like cats." size="lg" phase="listening" level={0.3} onStart={nothing} onStop={nothing} />
        </Stack>
      </Card>
      <Card>
        <Stack align="center">
          <SpeakButton text="Disabled: I like cats." phase="idle" disabled onStart={nothing} onStop={nothing} />
        </Stack>
      </Card>
    </Grid>
  ),
};
