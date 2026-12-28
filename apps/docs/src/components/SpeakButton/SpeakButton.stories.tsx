import { speakPhases } from '@ds/core';
import { AudioButton, Card, Grid, SpeakButton, Stack, Surface, Text, AppProvider, useAudio, useSpeech } from '@ds/ui';
import { pretendSpeech, pretendSpeechAfter, silentAudio } from '../../media/demo-sound.ts';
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
    <AppProvider createAudio={word}>
      <Surface tone="record" rounded>
        <Stack gap="lg" align="center">
          <Stack direction="horizontal" gap="sm" align="center">
            <AudioButton text="I like cats." source="i-like-cats.mp3" size="md" />
            <Text size="question">I like cats.</Text>
          </Stack>
          <SpeakButton text="I like cats." phase={speech.phase} onStart={speech.start} onStop={speech.stop} level={speech.level} />
        </Stack>
      </Surface>
    </AppProvider>
  );
}
/** Dokun, konuş, yeniden dokun. Örnek mikrofon gerçek değildir, ses yüksekliğini kendisi üretir. */
export const Interactive: Story = { render: () => <Try /> };

const parts = ['um', 'brel', 'la'];
const long = silentAudio(1.2);
const deaf = /* @__PURE__ */ pretendSpeechAfter(3);
function HelpTry() {
  const sample = useAudio('umbrella.mp3');
  const speech = useSpeech({ createSpeech: deaf });
  return (
    <Surface tone="record" rounded>
      <Stack gap="lg" align="center">
        <Stack direction="horizontal" gap="sm" align="center">
          <AudioButton text="umbrella" source={sample} size="md" />
          <Text size="question">umbrella</Text>
        </Stack>
        <SpeakButton text="umbrella" parts={parts} phase={speech.phase} misses={speech.misses} level={speech.level} onSample={sample.replay} onStart={speech.start} onStop={speech.stop} onSkip={nothing} />
      </Stack>
    </Surface>
  );
}
/** Üç kez duyulmayan kelime. Örnek yeniden çalar, sonra yavaş çalar ve kelime parçalanır, sonra başka bir yol önerilir. Kartlı hâli Konuşma ekranındadır. */
export const Help: Story = {
  render: () => (
    <AppProvider createAudio={long}>
      <HelpTry />
    </AppProvider>
  ),
};
/** İkinci yardım, kartsız ekranda: kelime butonun altında parçalara ayrıldı. */
export const Parts: Story = { args: { text: 'umbrella', phase: 'not-heard', misses: 2, parts } };
/** Üçüncü yardım: başka bir yol. Mikrofon açık kalır, isteyen yeniden dener. */
export const OtherWay: Story = { args: { text: 'umbrella', phase: 'not-heard', misses: 3, parts } };

/** Mikrofon tek başına: ekranda başka bir Tofy varsa. */
export const Alone: Story = { args: { phase: 'listening', level: 0.7, character: false } };

/** Konuşmanın bütün hâlleri ve küçük boy. Tofy tektir: yan yana duran örneklerde gelmez. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="md">
      {speakPhases.map((phase) => (
        <Card key={phase}>
          <Stack align="center">
            <SpeakButton text={`${phase}: I like cats.`} phase={phase} level={0.6} character={false} onStart={nothing} onStop={nothing} onSkip={nothing} />
          </Stack>
        </Card>
      ))}
      {[2, 3].map((misses) => (
        <Card key={misses}>
          <Stack align="center">
            <SpeakButton text={`${misses} misses: umbrella`} phase="not-heard" misses={misses} parts={parts} onStart={nothing} onStop={nothing} onSkip={nothing} />
          </Stack>
        </Card>
      ))}
      <Card>
        <Stack align="center">
          <SpeakButton text="Small: I like cats." size="lg" phase="listening" level={0.3} character={false} onStart={nothing} onStop={nothing} />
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
